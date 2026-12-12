"""Python port of src/lib/wargame/engine-v2.ts (mechanics v2).

Rules, constants and the order of random draws mirror the TypeScript engine.
Draws come from a NumPy PCG64 stream, so results match the TS engine
statistically, not draw for draw.

Also provides the epistemic layer for v2: a sampler of uncertain parameters
(Latin hypercube over documented ranges), a nested Monte Carlo runner and
sensitivity measures (Spearman, PRCC, first-order variance share).
"""

from __future__ import annotations

import copy
import math
import os
from dataclasses import dataclass, field, replace

import numpy as np

from naval_mc import OUTCOMES, Outcome, Summary, Uniform, crew_multiplier, default_config, merge


@dataclass(frozen=True)
class Missile:
    name: str
    warhead_kg: float
    mass_kg: float
    speed_ms: float
    intercept_factor: float


MISSILES = {
    "harpoon": Missile("Harpoon", 221, 690, 240, 1.0),
    "nsm": Missile("NSM", 125, 410, 310, 0.95),
    "exocet": Missile("Exocet MM40 Bl.3", 160, 870, 300, 1.0),
    "mst": Missile("Maritime Strike Tomahawk", 454, 1500, 245, 1.0),
    "oniks": Missile("P-800 Oniks", 250, 3000, 750, 0.8),
    "kalibr": Missile("3M54T/K Kalibr", 200, 1300, 850, 0.85),
    "kh22": Missile("Kh-22", 950, 5800, 1000, 0.65),
}


@dataclass(frozen=True)
class Profile:
    kind: str
    displacement_t: float
    asuw: int
    missile: Missile
    interceptors: int
    channels: int
    interceptor_pk: float
    soft_kill: float
    ciws_pk: float
    asw: bool


def _p(kind, disp, asuw, missile, interceptors=0, channels=0, pk=0.0, soft=0.0, ciws=0.0, asw=False):
    return Profile(kind, disp, asuw, MISSILES[missile], interceptors, channels, pk, soft, ciws, asw)


PROFILES = {
    "burke": _p("surface", 9200, 8, "harpoon", 48, 3, 0.7, 0.35, 0.5, True),
    "fremm": _p("surface", 6000, 8, "exocet", 16, 3, 0.7, 0.3, 0.0, True),
    "virginia": _p("submarine", 7900, 12, "mst", asw=True),
    "p8": _p("aircraft", 0, 4, "harpoon", asw=True),
    "nsm_battery": _p("coastal", 0, 12, "nsm"),
    "gorshkov": _p("surface", 5400, 16, "oniks", 32, 3, 0.6, 0.25, 0.4, True),
    "grigorovich": _p("surface", 4035, 8, "kalibr", 24, 2, 0.5, 0.2, 0.3, True),
    "yasen": _p("submarine", 13800, 32, "oniks", asw=True),
    "kilo": _p("submarine", 3950, 4, "kalibr"),
    "tu22": _p("aircraft", 0, 1, "kh22"),
}


@dataclass(frozen=True)
class Params:
    reliability: float = 0.92
    seeker_ph: float = 0.92
    shots_per_missile: int = 2
    catastrophe_tail: float = 0.05
    surprised_ciws: float = 0.3
    staying_coeff: float = 0.055
    staying_exponent: float = 1 / 3
    damage_exponent: float = 1 / 3
    damage_sigma: float = 0.5
    dud_rate: float = 0.05
    dud_fraction: float = 0.5
    degraded_at: float = 0.5
    sub_exposure: float = 0.3
    asw_kill: float = 0.5
    aircraft_loss_per_ship: float = 0.08
    aircraft_loss_cap: float = 0.6


TNT_J_PER_KG = 4.184e6


def tnt_equivalent_kg(m: Missile) -> float:
    return m.warhead_kg + 0.5 * m.mass_kg * m.speed_ms**2 / TNT_J_PER_KG


def missile_damage(m: Missile, p: Params = Params()) -> float:
    return (tnt_equivalent_kg(m) / tnt_equivalent_kg(MISSILES["harpoon"])) ** p.damage_exponent


def staying_power(pr: Profile, p: Params = Params()) -> float:
    if pr.kind == "surface":
        return p.staying_coeff * pr.displacement_t**p.staying_exponent
    if pr.kind == "coastal":
        return 1.0
    return 0.5


class Unit:
    __slots__ = ("side", "pr", "staying", "damage", "asuw", "icpt", "sensors", "sig", "alive")

    def __init__(self, side, pr, staying, t):
        self.side = side
        self.pr = pr
        self.staying = staying
        self.damage = 0.0
        self.asuw = pr.asuw
        self.icpt = pr.interceptors
        self.sensors = t["sensors"]
        self.sig = t["signature"]
        self.alive = True


def _spawn(side, cfg, profiles, p):
    out = []
    for tid, count in cfg[side].items():
        t = cfg["templates"].get(tid)
        pr = profiles.get(tid)
        if t is None or pr is None or t["side"] != side:
            continue
        s = staying_power(pr, p)
        out.extend(Unit(side, pr, s, t) for _ in range(min(10, max(0, math.floor(count)))))
    return out


def _living(units):
    return [x for x in units if x.alive]


def _degraded(x, p):
    return x.damage >= p.degraded_at * x.staying


def _targetable(x):
    return x.alive and x.pr.kind in ("surface", "coastal")


def _detection(seekers, targets, sea, crew):
    if not seekers or not targets:
        return 0.0
    sensor = sum(s.sensors for s in seekers) / len(seekers) * crew
    sig = sum(s.sig for s in targets) / len(targets)
    return min(0.95, max(0.05, sensor * (0.35 + sig * 0.55) * (1 - sea * 0.45)))


def _pick(defenders, u):
    pool = [x for x in defenders if _targetable(x)]
    if not pool:
        return None
    w = [0.35 + x.sig + min(1.0, x.damage / x.staying) * 0.4 for x in pool]
    r = u() * sum(w)
    for x, wi in zip(pool, w):
        r -= wi
        if r <= 0:
            return x
    return pool[-1]


def _lognormal_unit_mean(u, sigma):
    u1 = max(u(), 1e-12)
    u2 = u()
    z = math.sqrt(-2 * math.log(u1)) * math.cos(2 * math.pi * u2)
    return math.exp(sigma * z - sigma * sigma / 2)


def _fire(shooters, defenders, surprised, a_crew, d_crew, sea, p, u):
    hits, losses = [], []
    fails = (not surprised) and u() < p.catastrophe_tail / d_crew
    area = not surprised and not fails
    dcf = math.sqrt(d_crew)
    alive_def = _living(defenders)
    sams = [x for x in alive_def if x.pr.kind == "surface" and x.pr.interceptors > 0]
    eng = {id(s): (0 if _degraded(s, p) else s.pr.channels * 2) for s in sams}
    enemy_asw = any(x.pr.asw and x.pr.kind != "submarine" for x in alive_def)
    healthy = sum(1 for s in sams if not _degraded(s, p))

    for sh in shooters:
        if not sh.alive or sh.asuw <= 0:
            continue
        if not any(_targetable(x) for x in defenders):
            break
        volley = min(sh.asuw, 2 + math.floor(u() * 3))
        if _degraded(sh, p):
            volley = max(1, volley // 2)
        sh.asuw -= volley

        if sh.pr.kind == "aircraft":
            loss = min(p.aircraft_loss_cap, 1 - (1 - p.aircraft_loss_per_ship) ** healthy)
            if u() < loss:
                losses.append(sh)
        if sh.pr.kind == "submarine" and enemy_asw and u() < p.sub_exposure:
            if u() < p.asw_kill:
                losses.append(sh)

        m = sh.pr.missile
        base = missile_damage(m, p)
        for _ in range(volley):
            if u() >= p.reliability:
                continue
            tg = _pick(defenders, u)
            if tg is None:
                break
            killed = False
            if area:
                sam = next((s for s in sams if s.alive and s.icpt > 0 and eng[id(s)] > 0), None)
                if sam is not None:
                    eng[id(sam)] -= 1
                    pk = min(0.95, sam.pr.interceptor_pk * m.intercept_factor * dcf)
                    k = 0
                    while k < p.shots_per_missile and sam.icpt > 0 and not killed:
                        sam.icpt -= 1
                        if u() < pk:
                            killed = True
                        k += 1
            if killed:
                continue
            if area and u() < min(0.8, tg.pr.soft_kill * dcf):
                continue
            if u() >= p.seeker_ph * (1 - 0.15 * sea):
                continue
            ciws = (not fails) and ((not surprised) or u() < p.surprised_ciws)
            if ciws and tg.pr.ciws_pk > 0 and u() < min(0.9, tg.pr.ciws_pk * m.intercept_factor):
                continue
            dmg = base * _lognormal_unit_mean(u, p.damage_sigma) / dcf
            if u() < p.dud_rate:
                dmg *= p.dud_fraction
            hits.append((tg, dmg * min(1.2, math.sqrt(a_crew))))
    return hits, losses


def _apply(res):
    hits, losses = res
    for tg, dmg in hits:
        if not tg.alive:
            continue
        tg.damage += dmg
        if tg.damage >= tg.staying:
            tg.alive = False
    for x in losses:
        x.alive = False


def _classify(nato, rf, n_start, r_start):
    n_rem, r_rem = len(_living(nato)), len(_living(rf))
    if not n_rem and not r_rem:
        return "lethal_draw"
    if n_rem and not r_rem:
        return "nato_win"
    if r_rem and not n_rem:
        return "rf_win"
    n_frac, r_frac = n_rem / max(1, n_start), r_rem / max(1, r_start)
    if n_frac <= 0.4 and r_frac <= 0.4:
        return "lethal_draw"
    n_lost, r_lost = 1 - n_frac, 1 - r_frac
    if abs(n_lost - r_lost) < 0.15:
        return "nonlethal_draw"
    return "nato_win" if r_lost > n_lost else "rf_win"


def simulate_battle_v2(cfg: dict, u, profiles: dict = PROFILES, p: Params = Params()) -> Outcome:
    nato = _spawn("nato", cfg, profiles, p)
    rf = _spawn("rf", cfg, profiles, p)
    n_start, r_start = len(nato), len(rf)
    nc, rc = crew_multiplier(cfg["natoCrewD"]), crew_multiplier(cfg["rfCrewD"])
    sea = cfg["seaState"]

    def finish(salvos, det):
        n_rem, r_rem = len(_living(nato)), len(_living(rf))
        if n_start == 0 and r_start == 0:
            return Outcome("nonlethal_draw", salvos, 0, 0, det)
        return Outcome(_classify(nato, rf, n_start, r_start), salvos, n_rem, r_rem, det)

    if n_start == 0 or r_start == 0:
        return finish(0, "none")

    det = "none"
    for _ in range(6):
        n = u() < _detection(nato, rf, sea, nc)
        r = u() < _detection(rf, nato, sea, rc)
        det = "mutual" if n and r else "nato" if n else "rf" if r else "none"
        if det != "none":
            break
    if det == "none":
        return finish(0, "none")

    def armed(units):
        return [x for x in _living(units) if x.asuw > 0]

    salvos = 0
    if det == "nato":
        _apply(_fire(armed(nato), rf, True, nc, rc, sea, p, u))
        salvos = 1
    elif det == "rf":
        _apply(_fire(armed(rf), nato, True, rc, nc, sea, p, u))
        salvos = 1

    while salvos < cfg["maxSalvos"] and _living(nato) and _living(rf):
        if not armed(nato) and not armed(rf):
            break
        salvos += 1
        a = _fire(armed(nato), rf, False, nc, rc, sea, p, u)
        b = _fire(armed(rf), nato, False, rc, nc, sea, p, u)
        _apply(a)
        _apply(b)

    return finish(salvos, det)


def run_v2(cfg: dict, trials: int, seed, profiles: dict = PROFILES, p: Params = Params()) -> Summary:
    u = Uniform(seed)
    codes = {k: i for i, k in enumerate(OUTCOMES)}
    out = np.empty(trials, dtype=np.int8)
    nrem = np.empty(trials, dtype=np.int16)
    rrem = np.empty(trials, dtype=np.int16)
    sal = np.empty(trials, dtype=np.int16)
    det = []
    for i in range(trials):
        o = simulate_battle_v2(cfg, u, profiles, p)
        out[i] = codes[o.outcome]
        nrem[i] = o.nato_remaining
        rrem[i] = o.rf_remaining
        sal[i] = o.salvos
        det.append(o.detected_first)
    counts = {k: int((out == i).sum()) for i, k in enumerate(OUTCOMES)}
    return Summary(trials, counts, out, nrem, rrem, sal, det)


def _pool(workers):
    import multiprocessing as mp
    from concurrent.futures import ProcessPoolExecutor

    return ProcessPoolExecutor(max_workers=workers, mp_context=mp.get_context("spawn"))


def _chunk(args):
    cfg, n, ss, profiles, p = args
    return run_v2(cfg, n, np.random.default_rng(ss), profiles, p)


def run_v2_parallel(cfg, trials, seed, workers=None, chunks=8, profiles=PROFILES, p=Params()) -> Summary:
    workers = workers or os.cpu_count() or 1
    kids = np.random.SeedSequence(seed).spawn(chunks)
    sizes = [trials // chunks + (1 if i < trials % chunks else 0) for i in range(chunks)]
    tasks = [(cfg, n, ss, profiles, p) for n, ss in zip(sizes, kids) if n]
    if workers == 1:
        return merge([_chunk(t) for t in tasks])
    with _pool(workers) as ex:
        return merge(list(ex.map(_chunk, tasks)))


@dataclass(frozen=True)
class Factor:
    name: str
    lo: float
    hi: float
    source: str
    log: bool = False


FACTORS = (
    Factor("reliability", 0.85, 0.96, "CSIS 2023: 15% launch/transit failures; Schulte: undefended Ph 0.91"),
    Factor("seeker_ph", 0.85, 0.97, "CSIS 2023: 10% terminal guidance misses"),
    Factor("catastrophe_tail", 0.02, 0.10, "CSIS 2023: 5% defender failure tail"),
    Factor("surprised_ciws", 0.1, 0.5, "Schulte: defendable-but-surprised Ph 0.63-0.68"),
    Factor("staying_ref", 0.75, 2.2, "1 hit OOA (Hughes 2014) .. cube-root rule (Cares & Cowden)", log=True),
    Factor("staying_exponent", 1 / 3, 2 / 3, "Beall cube root .. Larham ~0.66 .. Harpoon D^0.667"),
    Factor("damage_exponent", 0.25, 0.6, "Harpoon E^(1/3) .. towards Beall linear in explosive"),
    Factor("damage_sigma", 0.3, 0.8, "Sheffield/Moskva vs Stark/Glamorgan spread"),
    Factor("dud_rate", 0.04, 0.10, "Tanker War 4%; Stark 1 of 2"),
    Factor("sub_exposure", 0.1, 0.5, "assumption"),
    Factor("asw_kill", 0.3, 0.7, "assumption"),
    Factor("aircraft_loss_per_ship", 0.03, 0.15, "assumption"),
    Factor("nato.pk", 0.75, 1.15, "SM-2/ESSM Pk 0.7-0.9 (RUSI), no combat Pk data"),
    Factor("rf.pk", 0.6, 1.15, "Redut/Shtil manufacturer claims vs Black Sea record"),
    Factor("nato.soft", 0.5, 1.5, "soft kill dominant pre-1991; no modern data"),
    Factor("rf.soft", 0.5, 1.5, "soft kill dominant pre-1991; no modern data"),
    Factor("nato.ciws", 0.6, 1.3, "Phalanx Gravely 2024; RAM >95% in tests"),
    Factor("rf.ciws", 0.5, 1.3, "AK-630/Palash, no combat data"),
    Factor("rf.missile_factor", 0.75, 1.15, "supersonic advantage vs Western SAMs, uncertain"),
    Factor("nato.missile_factor", 0.85, 1.1, "subsonic sea-skimmers, NSM low RCS"),
)

STAYING_REF_T = 6000.0


def factor_names() -> list[str]:
    return [f.name for f in FACTORS]


def latin_hypercube(n: int, rng: np.random.Generator) -> np.ndarray:
    k = len(FACTORS)
    cut = (np.arange(n)[:, None] + rng.random((n, k))) / n
    for j in range(k):
        rng.shuffle(cut[:, j])
    x = np.empty_like(cut)
    for j, f in enumerate(FACTORS):
        if f.log:
            x[:, j] = np.exp(math.log(f.lo) + cut[:, j] * (math.log(f.hi) - math.log(f.lo)))
        else:
            x[:, j] = f.lo + cut[:, j] * (f.hi - f.lo)
    return x


def _scale(pr: Profile, pk: float, soft: float, ciws: float) -> Profile:
    return replace(
        pr,
        interceptor_pk=min(0.95, pr.interceptor_pk * pk),
        soft_kill=min(0.8, pr.soft_kill * soft),
        ciws_pk=min(0.9, pr.ciws_pk * ciws),
    )


def build(x: np.ndarray) -> tuple[dict, Params]:
    v = dict(zip(factor_names(), x))
    g = v["staying_exponent"]
    p = Params(
        reliability=v["reliability"],
        seeker_ph=v["seeker_ph"],
        catastrophe_tail=v["catastrophe_tail"],
        surprised_ciws=v["surprised_ciws"],
        staying_coeff=v["staying_ref"] / STAYING_REF_T**g,
        staying_exponent=g,
        damage_exponent=v["damage_exponent"],
        damage_sigma=v["damage_sigma"],
        dud_rate=v["dud_rate"],
        sub_exposure=v["sub_exposure"],
        asw_kill=v["asw_kill"],
        aircraft_loss_per_ship=v["aircraft_loss_per_ship"],
    )
    nato_ids = {"burke", "fremm", "virginia", "p8", "nsm_battery"}
    profiles = {}
    for tid, pr in PROFILES.items():
        side = "nato" if tid in nato_ids else "rf"
        mf = v[f"{side}.missile_factor"]
        pr = replace(pr, missile=replace(pr.missile, intercept_factor=min(1.0, pr.missile.intercept_factor * mf)))
        profiles[tid] = _scale(pr, v[f"{side}.pk"], v[f"{side}.soft"], v[f"{side}.ciws"])
    return profiles, p


def nominal_vector() -> np.ndarray:
    nominal = {
        "reliability": 0.92, "seeker_ph": 0.92, "catastrophe_tail": 0.05, "surprised_ciws": 0.3,
        "staying_ref": 0.055 * STAYING_REF_T ** (1 / 3), "staying_exponent": 1 / 3, "damage_exponent": 1 / 3,
        "damage_sigma": 0.5, "dud_rate": 0.05, "sub_exposure": 0.3, "asw_kill": 0.5,
        "aircraft_loss_per_ship": 0.08,
    }
    return np.array([nominal.get(n, 1.0) for n in factor_names()])


def _epi_task(args):
    cfgs, x, inner, ss = args
    profiles, p = build(x)
    out = []
    for cfg, child in zip(cfgs, ss.spawn(len(cfgs))):
        s = run_v2(cfg, inner, np.random.default_rng(child), profiles, p)
        out.append((s.rate("nato_win"), s.rate("rf_win"), s.rate("lethal_draw"), s.rate("nonlethal_draw")))
    return out


def run_epistemic_v2(cfgs: list[dict], outer: int, inner: int, seed: int, workers=None) -> dict:
    """Nested MC for several scenarios on the same parameter sets (common random numbers)."""
    workers = workers or os.cpu_count() or 1
    root = np.random.SeedSequence(seed)
    lhs_ss, run_ss = root.spawn(2)
    X = latin_hypercube(outer, np.random.default_rng(lhs_ss))
    tasks = [(cfgs, X[i], inner, ss) for i, ss in enumerate(run_ss.spawn(outer))]
    if workers == 1:
        res = [_epi_task(t) for t in tasks]
    else:
        with _pool(workers) as ex:
            res = list(ex.map(_epi_task, tasks, chunksize=max(1, outer // (workers * 8))))
    arr = np.array(res)
    return {"X": X, "names": factor_names(), "inner": inner, "nato": arr[:, :, 0], "rf": arr[:, :, 1],
            "lethal": arr[:, :, 2], "nonlethal": arr[:, :, 3]}


def _rank(a: np.ndarray) -> np.ndarray:
    return np.argsort(np.argsort(a, axis=0), axis=0).astype(float)


def spearman_all(X: np.ndarray, y: np.ndarray) -> np.ndarray:
    R, ry = _rank(X), _rank(y)
    R = (R - R.mean(0)) / R.std(0)
    ry = (ry - ry.mean()) / ry.std()
    return (R * ry[:, None]).mean(0)


def prcc(X: np.ndarray, y: np.ndarray) -> np.ndarray:
    R, ry = _rank(X), _rank(y)
    n, k = R.shape
    out = np.empty(k)
    for j in range(k):
        Z = np.c_[np.ones(n), np.delete(R, j, axis=1)]
        rx = R[:, j] - Z @ np.linalg.lstsq(Z, R[:, j], rcond=None)[0]
        rr = ry - Z @ np.linalg.lstsq(Z, ry, rcond=None)[0]
        out[j] = np.corrcoef(rx, rr)[0, 1]
    return out


def first_order(X: np.ndarray, y: np.ndarray, bins: int = 20) -> np.ndarray:
    """Correlation-ratio estimate of first-order Sobol indices from an LHS sample."""
    var = y.var()
    out = np.empty(X.shape[1])
    for j in range(X.shape[1]):
        q = np.quantile(X[:, j], np.linspace(0, 1, bins + 1))
        idx = np.clip(np.searchsorted(q, X[:, j], side="right") - 1, 0, bins - 1)
        means = np.array([y[idx == b].mean() for b in range(bins)])
        sizes = np.array([(idx == b).sum() for b in range(bins)])
        out[j] = (sizes * (means - y.mean()) ** 2).sum() / len(y) / var
    return out


def first_order_null(n: int, bins: int = 20) -> float:
    """Expected first-order estimate for a factor with no effect (bias floor)."""
    return (bins - 1) / (n - 1)
