/**
 * Harpoon-inspired Monte Carlo: NATO vs РФ naval contact.
 * Abstracted public characteristics — not official Harpoon data tables.
 */

import { simulateBattleV2, type V2Params, type V2Profile } from "./engine-v2.ts";

export type SideId = "nato" | "rf";

export type NatoPlatformId =
  | "burke"
  | "fremm"
  | "virginia"
  | "p8"
  | "nsm_battery";

export type RfPlatformId =
  | "gorshkov"
  | "grigorovich"
  | "yasen"
  | "kilo"
  | "tu22";

export type PlatformId = NatoPlatformId | RfPlatformId;

export type PlatformTemplate = {
  id: PlatformId;
  side: SideId;
  name: string;
  short: string;
  /** Primary ASuW loadout label. */
  weapon: string;
  damagePoints: number;
  asuw: number;
  missilePh: number;
  missileDmg: number;
  pds: number;
  ecm: number;
  sensors: number;
  signature: number;
};

export type ForceLine = {
  templateId: PlatformId;
  count: number;
};

/** Cohen's d–style crew / training quality (paper: 0 / 0.2 / 0.8 / ~2.25). */
export type CrewEffect = 0 | 0.2 | 0.8 | 2.25;

export type BattleConfig = {
  nato: ForceLine[];
  rf: ForceLine[];
  templates: Record<PlatformId, PlatformTemplate>;
  seaState: number;
  maxSalvos: number;
  /** Training / crew quality for NATO (boosts Ph, sensors, first look). */
  natoCrewD: CrewEffect;
  /** Training / crew quality for РФ. */
  rfCrewD: CrewEffect;
  /** Combat mechanics: v1 (original abstract rules, default) or v2 (per-missile chain calibrated on open sources). */
  mechanics?: Mechanics;
  /** v2 only: overrides of platform profiles and global parameters. */
  v2?: {
    profiles?: Partial<Record<PlatformId, V2Profile>>;
    params?: Partial<V2Params>;
  };
};

export type Mechanics = "v1" | "v2";

/** Paper-style outcome taxonomy adapted to naval contact. */
export type OutcomeClass =
  | "nato_win"
  | "rf_win"
  | "nonlethal_draw"
  | "lethal_draw";

export type BattleOutcome = {
  winner: SideId | "draw";
  outcomeClass: OutcomeClass;
  salvos: number;
  natoRemaining: number;
  rfRemaining: number;
  natoSunk: number;
  rfSunk: number;
  natoAlive: boolean;
  rfAlive: boolean;
  detectedFirst: SideId | "mutual" | "none";
};

export type Rng = () => number;

export type MonteCarloSummary = {
  trials: number;
  natoWins: number;
  rfWins: number;
  nonlethalDraws: number;
  lethalDraws: number;
  natoWinRate: number;
  rfWinRate: number;
  nonlethalDrawRate: number;
  lethalDrawRate: number;
  /** (natoWins − rfWins) / trials — paper "training advantage" analogue. */
  natoAdvantage: number;
  natoSurvivalRate: number;
  rfSurvivalRate: number;
  avgSalvos: number;
  natoFirstDetect: number;
  rfFirstDetect: number;
  natoRemainingHist: number[];
  rfRemainingHist: number[];
  recent: BattleOutcome[];
};

/** Map Cohen's d to a combat multiplier (~1.0 at d=0). */
export function crewMultiplier(d: number): number {
  return 1 + Math.min(1.35, Math.max(0, d) * 0.42);
}

export const NATO_TEMPLATES: PlatformTemplate[] = [
  {
    id: "burke",
    side: "nato",
    name: "Arleigh Burke (DDG)",
    short: "Burke",
    weapon: "NSM / Harpoon + ESSM/SM",
    damagePoints: 155,
    asuw: 8,
    missilePh: 0.74,
    missileDmg: 52,
    pds: 0.42,
    ecm: 0.1,
    sensors: 0.88,
    signature: 0.72,
  },
  {
    id: "fremm",
    side: "nato",
    name: "FREMM / Type 26 (FFG)",
    short: "FREMM",
    weapon: "NSM / Exocet",
    damagePoints: 110,
    asuw: 8,
    missilePh: 0.7,
    missileDmg: 48,
    pds: 0.32,
    ecm: 0.08,
    sensors: 0.8,
    signature: 0.58,
  },
  {
    id: "virginia",
    side: "nato",
    name: "Virginia (SSN)",
    short: "Virginia",
    weapon: "Harpoon / Tomahawk ASuW",
    damagePoints: 85,
    asuw: 12,
    missilePh: 0.8,
    missileDmg: 58,
    pds: 0.04,
    ecm: 0.14,
    sensors: 0.92,
    signature: 0.22,
  },
  {
    id: "p8",
    side: "nato",
    name: "P-8 / ударна авіація",
    short: "P-8",
    weapon: "LRASM / Harpoon",
    damagePoints: 45,
    asuw: 4,
    missilePh: 0.76,
    missileDmg: 55,
    pds: 0.12,
    ecm: 0.06,
    sensors: 0.9,
    signature: 0.38,
  },
  {
    id: "nsm_battery",
    side: "nato",
    name: "Береговий NSM / Naval Strike",
    short: "NSM",
    weapon: "NSM",
    damagePoints: 35,
    asuw: 6,
    missilePh: 0.78,
    missileDmg: 50,
    pds: 0.05,
    ecm: 0.04,
    sensors: 0.65,
    signature: 0.3,
  },
];

export const RF_TEMPLATES: PlatformTemplate[] = [
  {
    id: "gorshkov",
    side: "rf",
    name: "Адмірал Горшков (пр. 22350)",
    short: "Горшков",
    weapon: "Онікс / Циркон / Калібр",
    damagePoints: 125,
    asuw: 16,
    missilePh: 0.76,
    missileDmg: 62,
    pds: 0.34,
    ecm: 0.09,
    sensors: 0.82,
    signature: 0.65,
  },
  {
    id: "grigorovich",
    side: "rf",
    name: "Адмірал Григорович (пр. 11356)",
    short: "Григорович",
    weapon: "Калібр 3M54 / Онікс",
    damagePoints: 100,
    asuw: 8,
    missilePh: 0.72,
    missileDmg: 58,
    pds: 0.28,
    ecm: 0.07,
    sensors: 0.74,
    signature: 0.6,
  },
  {
    id: "yasen",
    side: "rf",
    name: "Ясень-М (пр. 885М)",
    short: "Ясень",
    weapon: "Онікс / Калібр / Циркон",
    damagePoints: 95,
    asuw: 32,
    missilePh: 0.82,
    missileDmg: 65,
    pds: 0.05,
    ecm: 0.15,
    sensors: 0.9,
    signature: 0.2,
  },
  {
    id: "kilo",
    side: "rf",
    name: "Варшавянка (пр. 636.3)",
    short: "Кіло",
    weapon: "Калібр 3M54",
    damagePoints: 55,
    asuw: 4,
    missilePh: 0.75,
    missileDmg: 55,
    pds: 0.03,
    ecm: 0.1,
    sensors: 0.78,
    signature: 0.28,
  },
  {
    id: "tu22",
    side: "rf",
    name: "Ту-22М3 / морська авіація",
    short: "Ту-22М",
    weapon: "Х-32 / Х-22",
    damagePoints: 50,
    asuw: 3,
    missilePh: 0.68,
    missileDmg: 70,
    pds: 0.1,
    ecm: 0.05,
    sensors: 0.72,
    signature: 0.55,
  },
];

export function allTemplates(): PlatformTemplate[] {
  return [...NATO_TEMPLATES, ...RF_TEMPLATES];
}

export function defaultConfig(): BattleConfig {
  const templates = Object.fromEntries(
    allTemplates().map((t) => [t.id, t]),
  ) as Record<PlatformId, PlatformTemplate>;
  return {
    templates,
    seaState: 0.3,
    maxSalvos: 8,
    natoCrewD: 0.2,
    rfCrewD: 0,
    nato: [
      { templateId: "burke", count: 2 },
      { templateId: "fremm", count: 1 },
      { templateId: "virginia", count: 1 },
      { templateId: "p8", count: 1 },
      { templateId: "nsm_battery", count: 0 },
    ],
    rf: [
      { templateId: "gorshkov", count: 1 },
      { templateId: "grigorovich", count: 2 },
      { templateId: "yasen", count: 1 },
      { templateId: "kilo", count: 1 },
      { templateId: "tu22", count: 1 },
    ],
  };
}

type Ship = {
  side: SideId;
  templateId: PlatformId;
  hp: number;
  maxHp: number;
  asuwLeft: number;
  missilePh: number;
  missileDmg: number;
  pds: number;
  ecm: number;
  sensors: number;
  signature: number;
  alive: boolean;
};

function spawn(
  side: SideId,
  lines: ForceLine[],
  templates: Record<PlatformId, PlatformTemplate>,
): Ship[] {
  const out: Ship[] = [];
  for (const line of lines) {
    const t = templates[line.templateId];
    if (!t || t.side !== side) continue;
    const n = Math.min(10, Math.max(0, Math.floor(line.count)));
    for (let i = 0; i < n; i++) {
      out.push({
        side,
        templateId: t.id,
        hp: t.damagePoints,
        maxHp: t.damagePoints,
        asuwLeft: t.asuw,
        missilePh: t.missilePh,
        missileDmg: t.missileDmg,
        pds: t.pds,
        ecm: t.ecm,
        sensors: t.sensors,
        signature: t.signature,
        alive: true,
      });
    }
  }
  return out;
}

function living(ships: Ship[]): Ship[] {
  return ships.filter((s) => s.alive && s.hp > 0);
}

function pick(ships: Ship[], rng: Rng): Ship | null {
  const L = living(ships);
  if (!L.length) return null;
  const weights = L.map((s) => 0.35 + s.signature + (1 - s.hp / s.maxHp) * 0.4);
  const sum = weights.reduce((a, b) => a + b, 0);
  let r = rng() * sum;
  for (let i = 0; i < L.length; i++) {
    r -= weights[i]!;
    if (r <= 0) return L[i]!;
  }
  return L[L.length - 1]!;
}

function detectionChance(
  seekers: Ship[],
  targets: Ship[],
  seaState: number,
  crewMult: number,
): number {
  if (!seekers.length || !targets.length) return 0;
  const sensor =
    (seekers.reduce((s, x) => s + x.sensors, 0) / Math.max(1, seekers.length)) *
    crewMult;
  const sig =
    targets.reduce((s, x) => s + x.signature, 0) / Math.max(1, targets.length);
  const weather = 1 - seaState * 0.45;
  return Math.min(0.95, Math.max(0.05, sensor * (0.35 + sig * 0.55) * weather));
}

function resolveDetection(
  nato: Ship[],
  rf: Ship[],
  seaState: number,
  natoCrew: number,
  rfCrew: number,
  rng: Rng,
): SideId | "mutual" | "none" {
  const nSees = rng() < detectionChance(nato, rf, seaState, natoCrew);
  const rSees = rng() < detectionChance(rf, nato, seaState, rfCrew);
  if (nSees && rSees) return "mutual";
  if (nSees) return "nato";
  if (rSees) return "rf";
  return "none";
}

type Hit = { target: Ship; dmg: number; crit: boolean };

/**
 * Resolve one side's salvo against the defenders' state at the moment of
 * launch. Hits are returned, not applied, so that in a simultaneous exchange
 * neither side's damage (including crits that strip missiles) lands before the
 * other side has fired. Every launched missile is allocated to a defender that
 * was afloat at launch.
 */
function fireSalvo(
  shooters: Ship[],
  defenders: Ship[],
  seaState: number,
  crewMult: number,
  rng: Rng,
): Hit[] {
  const hits: Hit[] = [];
  const alive = living(defenders);
  if (!alive.length) return hits;
  const ecmAvg = alive.reduce((s, x) => s + x.ecm, 0) / alive.length;
  for (const shooter of shooters) {
    if (shooter.asuwLeft <= 0) continue;
    const volley = Math.min(shooter.asuwLeft, 2 + Math.floor(rng() * 3));
    shooter.asuwLeft -= volley;
    for (let m = 0; m < volley; m++) {
      const target = pick(alive, rng)!;
      let ph =
        shooter.missilePh * crewMult * (1 - seaState * 0.2) -
        ecmAvg -
        target.pds * 0.35;
      ph = Math.min(0.95, Math.max(0.05, ph));
      const pdsChance = target.pds * 0.55 * (2 - Math.min(1.4, crewMult));
      if (rng() < pdsChance) continue;
      if (rng() >= ph) continue;
      const dmg =
        shooter.missileDmg * (0.75 + rng() * 0.5) * Math.min(1.2, crewMult);
      const ratio = dmg / Math.max(1, target.hp);
      hits.push({
        target,
        dmg,
        crit: ratio > 0.35 && rng() < Math.min(0.8, ratio),
      });
    }
  }
  return hits;
}

function applyHits(hits: Hit[]) {
  for (const { target, dmg, crit } of hits) {
    if (!target.alive) continue;
    target.hp -= dmg;
    if (crit) {
      target.asuwLeft = Math.max(0, target.asuwLeft - 2);
      target.sensors *= 0.7;
      target.pds *= 0.75;
    }
    if (target.hp <= 0) {
      target.hp = 0;
      target.alive = false;
    }
  }
}

function classifyOutcome(
  natoRem: number,
  rfRem: number,
  natoStart: number,
  rfStart: number,
  nato: Ship[],
  rf: Ship[],
): { winner: SideId | "draw"; outcomeClass: OutcomeClass } {
  const natoAlive = natoRem > 0;
  const rfAlive = rfRem > 0;

  // Mutual annihilation → lethal draw (paper: both lethal outcomes)
  if (!natoAlive && !rfAlive) {
    return { winner: "draw", outcomeClass: "lethal_draw" };
  }
  if (natoAlive && !rfAlive) {
    return { winner: "nato", outcomeClass: "nato_win" };
  }
  if (rfAlive && !natoAlive) {
    return { winner: "rf", outcomeClass: "rf_win" };
  }

  const nHp = living(nato).reduce((s, x) => s + x.hp, 0);
  const rHp = living(rf).reduce((s, x) => s + x.hp, 0);
  const nFrac = natoRem / Math.max(1, natoStart);
  const rFrac = rfRem / Math.max(1, rfStart);

  // Both largely intact / inconclusive → non-lethal draw
  if (nFrac >= 0.7 && rFrac >= 0.7 && Math.abs(nHp - rHp) / Math.max(nHp, rHp, 1) < 0.2) {
    return { winner: "draw", outcomeClass: "nonlethal_draw" };
  }

  // Both mauled but still floating → lethal draw (mutual mission kill)
  if (nFrac <= 0.4 && rFrac <= 0.4) {
    return { winner: "draw", outcomeClass: "lethal_draw" };
  }

  if (nHp > rHp * 1.15) return { winner: "nato", outcomeClass: "nato_win" };
  if (rHp > nHp * 1.15) return { winner: "rf", outcomeClass: "rf_win" };
  return { winner: "draw", outcomeClass: "nonlethal_draw" };
}

export function simulateBattle(
  config: BattleConfig,
  rng: Rng = Math.random,
): BattleOutcome {
  if (config.mechanics === "v2") return simulateBattleV2(config, rng);
  const nato = spawn("nato", config.nato, config.templates);
  const rf = spawn("rf", config.rf, config.templates);
  const natoStart = nato.length;
  const rfStart = rf.length;
  const natoCrew = crewMultiplier(config.natoCrewD);
  const rfCrew = crewMultiplier(config.rfCrewD);

  const finish = (
    salvos: number,
    detectedFirst: BattleOutcome["detectedFirst"],
  ): BattleOutcome => {
    const natoRem = living(nato).length;
    const rfRem = living(rf).length;
    const { winner, outcomeClass } = classifyOutcome(
      natoRem,
      rfRem,
      natoStart,
      rfStart,
      nato,
      rf,
    );
    return {
      winner,
      outcomeClass,
      salvos,
      natoRemaining: natoRem,
      rfRemaining: rfRem,
      natoSunk: natoStart - natoRem,
      rfSunk: rfStart - rfRem,
      natoAlive: natoRem > 0,
      rfAlive: rfRem > 0,
      detectedFirst,
    };
  };

  if (natoStart === 0 && rfStart === 0) {
    return { ...finish(0, "none"), winner: "draw", outcomeClass: "nonlethal_draw" };
  }
  if (natoStart === 0 || rfStart === 0) return finish(0, "none");

  let detectedFirst = resolveDetection(
    nato,
    rf,
    config.seaState,
    natoCrew,
    rfCrew,
    rng,
  );
  for (let attempts = 0; detectedFirst === "none" && attempts < 5; attempts++) {
    detectedFirst = resolveDetection(
      nato,
      rf,
      config.seaState,
      natoCrew,
      rfCrew,
      rng,
    );
  }

  if (detectedFirst === "none") {
    return {
      winner: "draw",
      outcomeClass: "nonlethal_draw",
      salvos: 0,
      natoRemaining: natoStart,
      rfRemaining: rfStart,
      natoSunk: 0,
      rfSunk: 0,
      natoAlive: true,
      rfAlive: true,
      detectedFirst,
    };
  }

  const armed = (ships: Ship[]) => living(ships).filter((s) => s.asuwLeft > 0);

  let salvos = 0;
  if (detectedFirst === "nato") {
    applyHits(fireSalvo(armed(nato), rf, config.seaState, natoCrew, rng));
    salvos += 1;
  } else if (detectedFirst === "rf") {
    applyHits(fireSalvo(armed(rf), nato, config.seaState, rfCrew, rng));
    salvos += 1;
  }

  while (
    salvos < config.maxSalvos &&
    living(nato).length > 0 &&
    living(rf).length > 0
  ) {
    salvos += 1;
    const natoHits = fireSalvo(armed(nato), rf, config.seaState, natoCrew, rng);
    const rfHits = fireSalvo(armed(rf), nato, config.seaState, rfCrew, rng);
    applyHits(natoHits);
    applyHits(rfHits);
  }

  return finish(salvos, detectedFirst);
}

function emptyHist(size: number): number[] {
  return Array.from({ length: size }, () => 0);
}

/** 5 platform types × 10 units each (force editor cap). */
const MAX_FORCE_UNITS = 50;

export function emptySummary(maxUnits = MAX_FORCE_UNITS): MonteCarloSummary {
  return {
    trials: 0,
    natoWins: 0,
    rfWins: 0,
    nonlethalDraws: 0,
    lethalDraws: 0,
    natoWinRate: 0,
    rfWinRate: 0,
    nonlethalDrawRate: 0,
    lethalDrawRate: 0,
    natoAdvantage: 0,
    natoSurvivalRate: 0,
    rfSurvivalRate: 0,
    avgSalvos: 0,
    natoFirstDetect: 0,
    rfFirstDetect: 0,
    natoRemainingHist: emptyHist(maxUnits + 1),
    rfRemainingHist: emptyHist(maxUnits + 1),
    recent: [],
  };
}

export function accumulate(
  summary: MonteCarloSummary,
  outcome: BattleOutcome,
): MonteCarloSummary {
  const trials = summary.trials + 1;
  const natoWins =
    summary.natoWins + (outcome.outcomeClass === "nato_win" ? 1 : 0);
  const rfWins = summary.rfWins + (outcome.outcomeClass === "rf_win" ? 1 : 0);
  const nonlethalDraws =
    summary.nonlethalDraws +
    (outcome.outcomeClass === "nonlethal_draw" ? 1 : 0);
  const lethalDraws =
    summary.lethalDraws + (outcome.outcomeClass === "lethal_draw" ? 1 : 0);
  const natoSurvivals =
    summary.natoSurvivalRate * summary.trials + (outcome.natoAlive ? 1 : 0);
  const rfSurvivals =
    summary.rfSurvivalRate * summary.trials + (outcome.rfAlive ? 1 : 0);
  const avgSalvos =
    summary.avgSalvos + (outcome.salvos - summary.avgSalvos) / trials;
  const natoFirstDetect =
    summary.natoFirstDetect +
    (outcome.detectedFirst === "nato" || outcome.detectedFirst === "mutual"
      ? 1
      : 0);
  const rfFirstDetect =
    summary.rfFirstDetect +
    (outcome.detectedFirst === "rf" || outcome.detectedFirst === "mutual"
      ? 1
      : 0);

  const natoRemainingHist = summary.natoRemainingHist.slice();
  const rfRemainingHist = summary.rfRemainingHist.slice();
  const ni = Math.min(outcome.natoRemaining, natoRemainingHist.length - 1);
  const ri = Math.min(outcome.rfRemaining, rfRemainingHist.length - 1);
  natoRemainingHist[ni] = (natoRemainingHist[ni] ?? 0) + 1;
  rfRemainingHist[ri] = (rfRemainingHist[ri] ?? 0) + 1;

  return {
    trials,
    natoWins,
    rfWins,
    nonlethalDraws,
    lethalDraws,
    natoWinRate: natoWins / trials,
    rfWinRate: rfWins / trials,
    nonlethalDrawRate: nonlethalDraws / trials,
    lethalDrawRate: lethalDraws / trials,
    natoAdvantage: (natoWins - rfWins) / trials,
    natoSurvivalRate: natoSurvivals / trials,
    rfSurvivalRate: rfSurvivals / trials,
    avgSalvos,
    natoFirstDetect,
    rfFirstDetect,
    natoRemainingHist,
    rfRemainingHist,
    recent: [outcome, ...summary.recent].slice(0, 12),
  };
}

export function forceHeadcount(lines: ForceLine[]): number {
  return lines.reduce((s, l) => s + Math.max(0, Math.floor(l.count)), 0);
}

export function estimatePower(
  lines: ForceLine[],
  templates: Record<PlatformId, PlatformTemplate>,
): number {
  return lines.reduce((s, l) => {
    const t = templates[l.templateId];
    if (!t) return s;
    return (
      s +
      l.count *
        (t.asuw * t.missilePh * t.missileDmg * 0.12 +
          t.damagePoints * 0.22 +
          t.sensors * 40 +
          t.pds * 50)
    );
  }, 0);
}

export function sideLines(config: BattleConfig, side: SideId): ForceLine[] {
  return side === "nato" ? config.nato : config.rf;
}

export function sideTemplates(side: SideId): PlatformTemplate[] {
  return side === "nato" ? NATO_TEMPLATES : RF_TEMPLATES;
}
