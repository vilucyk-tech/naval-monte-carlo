/**
 * Mechanics v2: per-missile engagement chain calibrated on open sources.
 *
 * Differences from v1 (see research_notes/ and reports/ for sources):
 * - Each missile passes a chain instead of one combined roll, so point defence
 *   is counted once: reliability → area SAM (limited channels and magazine,
 *   shoot-shoot) → soft kill → seeker → CIWS. Saturation emerges from channels.
 * - A defender that has not detected the attacker is surprised: no area SAM
 *   and no soft kill against that salvo, CIWS only sometimes (Schulte 1994:
 *   Ph 0.68 "defendable but surprised" vs 0.26 defended).
 * - Each salvo a side's defence can fail outright (CSIS 2023 catastrophe tail).
 * - Staying power to put a ship out of action scales with displacement^γ
 *   (Beall/Hughes cube-root rule), calibrated so one Harpoon-class hit usually
 *   puts a destroyer out of action (Hughes 2014; Sheffield, Stark, Hanit,
 *   Moskva). Damage per missile scales with (warhead + kinetic energy, kg TNT)^δ
 *   (Harpoon game rule δ = 1/3), with a heavy lognormal spread and duds.
 * - Anti-ship missiles never target submarines or aircraft. Submarines are
 *   lost to ASW only after they reveal themselves by firing; strike aircraft
 *   are attrited by the enemy's area SAMs when they launch.
 */

import type {
  BattleConfig,
  BattleOutcome,
  OutcomeClass,
  PlatformId,
  Rng,
  SideId,
} from "./engine.ts";

export type PlatformKind = "surface" | "submarine" | "aircraft" | "coastal";

export type MissileProfile = {
  name: string;
  warheadKg: number;
  massKg: number;
  speedMs: number;
  /** Interceptor Pk multiplier: 1 subsonic sea-skimmer, < 1 supersonic. */
  interceptFactor: number;
};

export type V2Profile = {
  kind: PlatformKind;
  displacementT: number;
  asuw: number;
  missile: MissileProfile;
  /** Area / point SAM rounds available for missile defence. */
  interceptors: number;
  /** Missiles the ship can engage with SAMs during one salvo. */
  channels: number;
  interceptorPk: number;
  softKill: number;
  ciwsPk: number;
  asw: boolean;
};

export type V2Params = {
  reliability: number;
  seekerPh: number;
  shotsPerMissile: number;
  catastropheTail: number;
  surprisedCiws: number;
  stayingCoeff: number;
  stayingExponent: number;
  damageExponent: number;
  damageSigma: number;
  dudRate: number;
  dudFraction: number;
  degradedAt: number;
  subExposure: number;
  aswKill: number;
  aircraftLossPerShip: number;
  aircraftLossCap: number;
};

const HARPOON: MissileProfile = {
  name: "Harpoon",
  warheadKg: 221,
  massKg: 690,
  speedMs: 240,
  interceptFactor: 1,
};

export const MISSILES = {
  harpoon: HARPOON,
  nsm: { name: "NSM", warheadKg: 125, massKg: 410, speedMs: 310, interceptFactor: 0.95 },
  exocet: {
    name: "Exocet MM40 Bl.3",
    warheadKg: 160,
    massKg: 870,
    speedMs: 300,
    interceptFactor: 1,
  },
  mst: {
    name: "Maritime Strike Tomahawk",
    warheadKg: 454,
    massKg: 1500,
    speedMs: 245,
    interceptFactor: 1,
  },
  oniks: { name: "П-800 Онікс", warheadKg: 250, massKg: 3000, speedMs: 750, interceptFactor: 0.8 },
  kalibr: {
    name: "3М54Т/К Калібр",
    warheadKg: 200,
    massKg: 1300,
    speedMs: 850,
    interceptFactor: 0.85,
  },
  kh22: { name: "Х-22", warheadKg: 950, massKg: 5800, speedMs: 1000, interceptFactor: 0.65 },
} satisfies Record<string, MissileProfile>;

export const V2_PROFILES: Record<PlatformId, V2Profile> = {
  burke: {
    kind: "surface",
    displacementT: 9200,
    asuw: 8,
    missile: MISSILES.harpoon,
    interceptors: 48,
    channels: 3,
    interceptorPk: 0.7,
    softKill: 0.35,
    ciwsPk: 0.5,
    asw: true,
  },
  fremm: {
    kind: "surface",
    displacementT: 6000,
    asuw: 8,
    missile: MISSILES.exocet,
    interceptors: 16,
    channels: 3,
    interceptorPk: 0.7,
    softKill: 0.3,
    ciwsPk: 0,
    asw: true,
  },
  virginia: {
    kind: "submarine",
    displacementT: 7900,
    asuw: 12,
    missile: MISSILES.mst,
    interceptors: 0,
    channels: 0,
    interceptorPk: 0,
    softKill: 0,
    ciwsPk: 0,
    asw: true,
  },
  p8: {
    kind: "aircraft",
    displacementT: 0,
    asuw: 4,
    missile: MISSILES.harpoon,
    interceptors: 0,
    channels: 0,
    interceptorPk: 0,
    softKill: 0,
    ciwsPk: 0,
    asw: true,
  },
  nsm_battery: {
    kind: "coastal",
    displacementT: 0,
    asuw: 12,
    missile: MISSILES.nsm,
    interceptors: 0,
    channels: 0,
    interceptorPk: 0,
    softKill: 0,
    ciwsPk: 0,
    asw: false,
  },
  gorshkov: {
    kind: "surface",
    displacementT: 5400,
    asuw: 16,
    missile: MISSILES.oniks,
    interceptors: 32,
    channels: 3,
    interceptorPk: 0.6,
    softKill: 0.25,
    ciwsPk: 0.4,
    asw: true,
  },
  grigorovich: {
    kind: "surface",
    displacementT: 4035,
    asuw: 8,
    missile: MISSILES.kalibr,
    interceptors: 24,
    channels: 2,
    interceptorPk: 0.5,
    softKill: 0.2,
    ciwsPk: 0.3,
    asw: true,
  },
  yasen: {
    kind: "submarine",
    displacementT: 13800,
    asuw: 32,
    missile: MISSILES.oniks,
    interceptors: 0,
    channels: 0,
    interceptorPk: 0,
    softKill: 0,
    ciwsPk: 0,
    asw: true,
  },
  kilo: {
    kind: "submarine",
    displacementT: 3950,
    asuw: 4,
    missile: MISSILES.kalibr,
    interceptors: 0,
    channels: 0,
    interceptorPk: 0,
    softKill: 0,
    ciwsPk: 0,
    asw: false,
  },
  tu22: {
    kind: "aircraft",
    displacementT: 0,
    asuw: 1,
    missile: MISSILES.kh22,
    interceptors: 0,
    channels: 0,
    interceptorPk: 0,
    softKill: 0,
    ciwsPk: 0,
    asw: false,
  },
};

export const DEFAULT_V2_PARAMS: V2Params = {
  reliability: 0.92,
  seekerPh: 0.92,
  shotsPerMissile: 2,
  catastropheTail: 0.05,
  surprisedCiws: 0.3,
  stayingCoeff: 0.055,
  stayingExponent: 1 / 3,
  damageExponent: 1 / 3,
  damageSigma: 0.5,
  dudRate: 0.05,
  dudFraction: 0.5,
  degradedAt: 0.5,
  subExposure: 0.3,
  aswKill: 0.5,
  aircraftLossPerShip: 0.08,
  aircraftLossCap: 0.6,
};

const TNT_J_PER_KG = 4.184e6;

export function tntEquivalentKg(m: MissileProfile): number {
  return m.warheadKg + (0.5 * m.massKg * m.speedMs ** 2) / TNT_J_PER_KG;
}

/** Damage of one hit in Harpoon-hit equivalents. */
export function missileDamage(m: MissileProfile, p: V2Params = DEFAULT_V2_PARAMS): number {
  return (tntEquivalentKg(m) / tntEquivalentKg(HARPOON)) ** p.damageExponent;
}

/** Harpoon-hit equivalents needed to put a platform out of action. */
export function stayingPower(profile: V2Profile, p: V2Params = DEFAULT_V2_PARAMS): number {
  if (profile.kind === "surface")
    return p.stayingCoeff * profile.displacementT ** p.stayingExponent;
  if (profile.kind === "coastal") return 1;
  return 0.5;
}

function crewMultiplier(d: number): number {
  return 1 + Math.min(1.35, Math.max(0, d) * 0.42);
}

type Unit = {
  side: SideId;
  id: PlatformId;
  profile: V2Profile;
  staying: number;
  damage: number;
  asuwLeft: number;
  interceptorsLeft: number;
  sensors: number;
  signature: number;
  alive: boolean;
  exposed: boolean;
};

function spawn(
  side: SideId,
  config: BattleConfig,
  profiles: Record<PlatformId, V2Profile>,
  p: V2Params,
): Unit[] {
  const out: Unit[] = [];
  for (const line of config[side]) {
    const t = config.templates[line.templateId];
    const profile = profiles[line.templateId];
    if (!t || !profile || t.side !== side) continue;
    const n = Math.min(10, Math.max(0, Math.floor(line.count)));
    for (let i = 0; i < n; i++) {
      out.push({
        side,
        id: t.id,
        profile,
        staying: stayingPower(profile, p),
        damage: 0,
        asuwLeft: profile.asuw,
        interceptorsLeft: profile.interceptors,
        sensors: t.sensors,
        signature: t.signature,
        alive: true,
        exposed: false,
      });
    }
  }
  return out;
}

const living = (units: Unit[]) => units.filter((u) => u.alive);
const degraded = (u: Unit, p: V2Params) => u.damage >= p.degradedAt * u.staying;
const targetable = (u: Unit) =>
  u.alive && (u.profile.kind === "surface" || u.profile.kind === "coastal");

function detectionChance(seekers: Unit[], targets: Unit[], seaState: number, crew: number): number {
  if (!seekers.length || !targets.length) return 0;
  const sensor = (seekers.reduce((s, x) => s + x.sensors, 0) / seekers.length) * crew;
  const sig = targets.reduce((s, x) => s + x.signature, 0) / targets.length;
  return Math.min(0.95, Math.max(0.05, sensor * (0.35 + sig * 0.55) * (1 - seaState * 0.45)));
}

function pickTarget(defenders: Unit[], rng: Rng): Unit | null {
  const pool = defenders.filter(targetable);
  if (!pool.length) return null;
  const w = pool.map((u) => 0.35 + u.signature + Math.min(1, u.damage / u.staying) * 0.4);
  let r = rng() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < pool.length; i++) {
    r -= w[i]!;
    if (r <= 0) return pool[i]!;
  }
  return pool[pool.length - 1]!;
}

function lognormalUnitMean(rng: Rng, sigma: number): number {
  const u1 = Math.max(rng(), 1e-12);
  const u2 = rng();
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  return Math.exp(sigma * z - (sigma * sigma) / 2);
}

type Hit = { target: Unit; dmg: number };

type SalvoResult = { hits: Hit[]; aswLosses: Unit[]; airLosses: Unit[] };

function fireSalvo(
  shooters: Unit[],
  defenders: Unit[],
  surprised: boolean,
  attackCrew: number,
  defendCrew: number,
  seaState: number,
  p: V2Params,
  rng: Rng,
): SalvoResult {
  const result: SalvoResult = { hits: [], aswLosses: [], airLosses: [] };
  const defenceFails = !surprised && rng() < p.catastropheTail / defendCrew;
  const areaDefence = !surprised && !defenceFails;
  const defCrewFactor = Math.sqrt(defendCrew);
  const sams = living(defenders).filter(
    (u) => u.profile.kind === "surface" && u.profile.interceptors > 0,
  );
  const engagementsLeft = new Map<Unit, number>();
  for (const s of sams) engagementsLeft.set(s, degraded(s, p) ? 0 : s.profile.channels * 2);
  const enemyAsw = living(defenders).some((u) => u.profile.asw && u.profile.kind !== "submarine");
  const healthySams = sams.filter((s) => !degraded(s, p)).length;

  for (const shooter of shooters) {
    if (!shooter.alive || shooter.asuwLeft <= 0) continue;
    if (!defenders.some(targetable)) break;
    let volley = Math.min(shooter.asuwLeft, 2 + Math.floor(rng() * 3));
    if (degraded(shooter, p)) volley = Math.max(1, Math.floor(volley / 2));
    shooter.asuwLeft -= volley;

    if (shooter.profile.kind === "aircraft") {
      const loss = Math.min(p.aircraftLossCap, 1 - (1 - p.aircraftLossPerShip) ** healthySams);
      if (rng() < loss) result.airLosses.push(shooter);
    }
    if (shooter.profile.kind === "submarine" && enemyAsw && rng() < p.subExposure) {
      shooter.exposed = true;
      if (rng() < p.aswKill) result.aswLosses.push(shooter);
    }

    const m = shooter.profile.missile;
    const baseDmg = missileDamage(m, p);
    for (let k = 0; k < volley; k++) {
      if (rng() >= p.reliability) continue;
      const target = pickTarget(defenders, rng);
      if (!target) break;

      let killed = false;
      if (areaDefence) {
        const shooterSam = sams.find(
          (s) => s.alive && s.interceptorsLeft > 0 && (engagementsLeft.get(s) ?? 0) > 0,
        );
        if (shooterSam) {
          engagementsLeft.set(shooterSam, (engagementsLeft.get(shooterSam) ?? 0) - 1);
          const pk = Math.min(
            0.95,
            shooterSam.profile.interceptorPk * m.interceptFactor * defCrewFactor,
          );
          for (
            let s = 0;
            s < p.shotsPerMissile && shooterSam.interceptorsLeft > 0 && !killed;
            s++
          ) {
            shooterSam.interceptorsLeft -= 1;
            if (rng() < pk) killed = true;
          }
        }
      }
      if (killed) continue;

      if (areaDefence && rng() < Math.min(0.8, target.profile.softKill * defCrewFactor)) continue;

      if (rng() >= p.seekerPh * (1 - 0.15 * seaState)) continue;

      const ciwsActive = !defenceFails && (!surprised || rng() < p.surprisedCiws);
      if (
        ciwsActive &&
        target.profile.ciwsPk > 0 &&
        rng() < Math.min(0.9, target.profile.ciwsPk * m.interceptFactor)
      )
        continue;

      let dmg = (baseDmg * lognormalUnitMean(rng, p.damageSigma)) / defCrewFactor;
      if (rng() < p.dudRate) dmg *= p.dudFraction;
      result.hits.push({ target, dmg: dmg * Math.min(1.2, Math.sqrt(attackCrew)) });
    }
  }
  return result;
}

function apply(result: SalvoResult) {
  for (const { target, dmg } of result.hits) {
    if (!target.alive) continue;
    target.damage += dmg;
    if (target.damage >= target.staying) target.alive = false;
  }
  for (const u of result.aswLosses) u.alive = false;
  for (const u of result.airLosses) u.alive = false;
}

function classify(
  nato: Unit[],
  rf: Unit[],
  natoStart: number,
  rfStart: number,
): { winner: SideId | "draw"; outcomeClass: OutcomeClass } {
  const nRem = living(nato).length;
  const rRem = living(rf).length;
  if (!nRem && !rRem) return { winner: "draw", outcomeClass: "lethal_draw" };
  if (nRem && !rRem) return { winner: "nato", outcomeClass: "nato_win" };
  if (rRem && !nRem) return { winner: "rf", outcomeClass: "rf_win" };
  const nFrac = nRem / Math.max(1, natoStart);
  const rFrac = rRem / Math.max(1, rfStart);
  if (nFrac <= 0.4 && rFrac <= 0.4) return { winner: "draw", outcomeClass: "lethal_draw" };
  const nLost = 1 - nFrac;
  const rLost = 1 - rFrac;
  if (Math.abs(nLost - rLost) < 0.15) return { winner: "draw", outcomeClass: "nonlethal_draw" };
  return rLost > nLost
    ? { winner: "nato", outcomeClass: "nato_win" }
    : { winner: "rf", outcomeClass: "rf_win" };
}

export function simulateBattleV2(config: BattleConfig, rng: Rng): BattleOutcome {
  const profiles = { ...V2_PROFILES, ...config.v2?.profiles } as Record<PlatformId, V2Profile>;
  const p: V2Params = { ...DEFAULT_V2_PARAMS, ...config.v2?.params };
  const nato = spawn("nato", config, profiles, p);
  const rf = spawn("rf", config, profiles, p);
  const natoStart = nato.length;
  const rfStart = rf.length;
  const natoCrew = crewMultiplier(config.natoCrewD);
  const rfCrew = crewMultiplier(config.rfCrewD);

  const finish = (salvos: number, detectedFirst: BattleOutcome["detectedFirst"]): BattleOutcome => {
    const natoRemaining = living(nato).length;
    const rfRemaining = living(rf).length;
    const c =
      natoStart === 0 && rfStart === 0
        ? { winner: "draw" as const, outcomeClass: "nonlethal_draw" as const }
        : classify(nato, rf, natoStart, rfStart);
    return {
      ...c,
      salvos,
      natoRemaining,
      rfRemaining,
      natoSunk: natoStart - natoRemaining,
      rfSunk: rfStart - rfRemaining,
      natoAlive: natoRemaining > 0,
      rfAlive: rfRemaining > 0,
      detectedFirst,
    };
  };

  if (natoStart === 0 || rfStart === 0) return finish(0, "none");

  let detected: BattleOutcome["detectedFirst"] = "none";
  for (let attempt = 0; attempt < 6 && detected === "none"; attempt++) {
    const n = rng() < detectionChance(nato, rf, config.seaState, natoCrew);
    const r = rng() < detectionChance(rf, nato, config.seaState, rfCrew);
    detected = n && r ? "mutual" : n ? "nato" : r ? "rf" : "none";
  }
  if (detected === "none") return finish(0, "none");

  const armed = (units: Unit[]) => living(units).filter((u) => u.asuwLeft > 0);
  let salvos = 0;
  if (detected === "nato") {
    apply(fireSalvo(armed(nato), rf, true, natoCrew, rfCrew, config.seaState, p, rng));
    salvos = 1;
  } else if (detected === "rf") {
    apply(fireSalvo(armed(rf), nato, true, rfCrew, natoCrew, config.seaState, p, rng));
    salvos = 1;
  }

  while (salvos < config.maxSalvos && living(nato).length && living(rf).length) {
    if (!armed(nato).length && !armed(rf).length) break;
    salvos += 1;
    const a = fireSalvo(armed(nato), rf, false, natoCrew, rfCrew, config.seaState, p, rng);
    const b = fireSalvo(armed(rf), nato, false, rfCrew, natoCrew, config.seaState, p, rng);
    apply(a);
    apply(b);
  }

  return finish(salvos, detected);
}
