"""Python port of src/lib/wargame/engine.ts (simultaneous-salvo version).

Mechanics, constants and outcome rules mirror the TypeScript engine one to one.
Random draws come from a NumPy PCG64 stream, so results match the TS engine
statistically, not draw for draw.
"""

from __future__ import annotations

import copy
import math
from dataclasses import dataclass, field

import numpy as np

STAT_KEYS = ("damagePoints", "asuw", "missilePh", "missileDmg", "pds", "ecm", "sensors", "signature")


def _t(id, side, name, dp, asuw, ph, dmg, pds, ecm, sensors, signature):
    return {
        "id": id, "side": side, "name": name,
        "damagePoints": dp, "asuw": asuw, "missilePh": ph, "missileDmg": dmg,
        "pds": pds, "ecm": ecm, "sensors": sensors, "signature": signature,
    }


NATO_TEMPLATES = [
    _t("burke", "nato", "Arleigh Burke (DDG)", 155, 8, 0.74, 52, 0.42, 0.10, 0.88, 0.72),
    _t("fremm", "nato", "FREMM / Type 26 (FFG)", 110, 8, 0.70, 48, 0.32, 0.08, 0.80, 0.58),
    _t("virginia", "nato", "Virginia (SSN)", 85, 12, 0.80, 58, 0.04, 0.14, 0.92, 0.22),
    _t("p8", "nato", "P-8 / ударна авіація", 45, 4, 0.76, 55, 0.12, 0.06, 0.90, 0.38),
    _t("nsm_battery", "nato", "Береговий NSM", 35, 6, 0.78, 50, 0.05, 0.04, 0.65, 0.30),
]

RF_TEMPLATES = [
    _t("gorshkov", "rf", "Адмірал Горшков (пр. 22350)", 125, 16, 0.76, 62, 0.34, 0.09, 0.82, 0.65),
    _t("grigorovich", "rf", "Адмірал Григорович (пр. 11356)", 100, 8, 0.72, 58, 0.28, 0.07, 0.74, 0.60),
    _t("yasen", "rf", "Ясень-М (пр. 885М)", 95, 32, 0.82, 65, 0.05, 0.15, 0.90, 0.20),
    _t("kilo", "rf", "Варшавянка (пр. 636.3)", 55, 4, 0.75, 55, 0.03, 0.10, 0.78, 0.28),
    _t("tu22", "rf", "Ту-22М3 / морська авіація", 50, 3, 0.68, 70, 0.10, 0.05, 0.72, 0.55),
]

OUTCOMES = ("nato_win", "rf_win", "nonlethal_draw", "lethal_draw")


def default_config() -> dict:
    return {
        "templates": {t["id"]: dict(t) for t in NATO_TEMPLATES + RF_TEMPLATES},
        "seaState": 0.3,
        "maxSalvos": 8,
        "natoCrewD": 0.2,
        "rfCrewD": 0.0,
        "nato": {"burke": 2, "fremm": 1, "virginia": 1, "p8": 1, "nsm_battery": 0},
        "rf": {"gorshkov": 1, "grigorovich": 2, "yasen": 1, "kilo": 1, "tu22": 1},
    }


def crew_multiplier(d: float) -> float:
    return 1 + min(1.35, max(0.0, d) * 0.42)


class Uniform:
    """Buffered U[0,1) stream on top of numpy's PCG64."""

    __slots__ = ("_rng", "_buf", "_i", "_n")

    def __init__(self, seed_or_rng, block: int = 1 << 16):
        self._rng = seed_or_rng if isinstance(seed_or_rng, np.random.Generator) else np.random.default_rng(seed_or_rng)
        self._n = block
        self._buf = self._rng.random(block).tolist()
        self._i = 0

    def __call__(self) -> float:
        if self._i == self._n:
            self._buf = self._rng.random(self._n).tolist()
            self._i = 0
        x = self._buf[self._i]
        self._i += 1
        return x


class Ship:
    __slots__ = ("tid", "hp", "max_hp", "asuw", "ph", "dmg", "pds", "ecm", "sensors", "sig", "alive")

    def __init__(self, t):
        self.tid = t["id"]
        self.hp = float(t["damagePoints"])
        self.max_hp = float(t["damagePoints"])
        self.asuw = int(t["asuw"])
        self.ph = t["missilePh"]
        self.dmg = t["missileDmg"]
        self.pds = t["pds"]
        self.ecm = t["ecm"]
        self.sensors = t["sensors"]
        self.sig = t["signature"]
        self.alive = True


def _spawn(side, lines, templates):
    out = []
    for tid, count in lines.items():
        t = templates.get(tid)
        if t is None or t["side"] != side:
            continue
        n = min(10, max(0, math.floor(count)))
        out.extend(Ship(t) for _ in range(n))
    return out


def _living(ships):
    return [s for s in ships if s.alive and s.hp > 0]


def _pick(alive, u):
    weights = [0.35 + s.sig + (1 - s.hp / s.max_hp) * 0.4 for s in alive]
    r = u() * sum(weights)
    for s, w in zip(alive, weights):
        r -= w
        if r <= 0:
            return s
    return alive[-1]


def _clamp(x, lo=0.05, hi=0.95):
    return min(hi, max(lo, x))


def _detection_chance(seekers, targets, sea, crew):
    if not seekers or not targets:
        return 0.0
    sensor = sum(s.sensors for s in seekers) / len(seekers) * crew
    sig = sum(s.sig for s in targets) / len(targets)
    return _clamp(sensor * (0.35 + sig * 0.55) * (1 - sea * 0.45))


def _resolve_detection(nato, rf, sea, nc, rc, u):
    n_sees = u() < _detection_chance(nato, rf, sea, nc)
    r_sees = u() < _detection_chance(rf, nato, sea, rc)
    if n_sees and r_sees:
        return "mutual"
    if n_sees:
        return "nato"
    if r_sees:
        return "rf"
    return "none"


def _fire_salvo(shooters, defenders, sea, crew, u):
    hits = []
    alive = _living(defenders)
    if not alive:
        return hits
    ecm_avg = sum(s.ecm for s in alive) / len(alive)
    for sh in shooters:
        if sh.asuw <= 0:
            continue
        volley = min(sh.asuw, 2 + math.floor(u() * 3))
        sh.asuw -= volley
        for _ in range(volley):
            tg = _pick(alive, u)
            ph = _clamp(sh.ph * crew * (1 - sea * 0.2) - ecm_avg - tg.pds * 0.35)
            pds_chance = tg.pds * 0.55 * (2 - min(1.4, crew))
            if u() < pds_chance:
                continue
            if u() >= ph:
                continue
            dmg = sh.dmg * (0.75 + u() * 0.5) * min(1.2, crew)
            ratio = dmg / max(1.0, tg.hp)
            crit = ratio > 0.35 and u() < min(0.8, ratio)
            hits.append((tg, dmg, crit))
    return hits


def _apply(hits):
    for tg, dmg, crit in hits:
        if not tg.alive:
            continue
        tg.hp -= dmg
        if crit:
            tg.asuw = max(0, tg.asuw - 2)
            tg.sensors *= 0.7
            tg.pds *= 0.75
        if tg.hp <= 0:
            tg.hp = 0.0
            tg.alive = False


def _classify(n_rem, r_rem, n_start, r_start, nato, rf):
    n_alive, r_alive = n_rem > 0, r_rem > 0
    if not n_alive and not r_alive:
        return "lethal_draw"
    if n_alive and not r_alive:
        return "nato_win"
    if r_alive and not n_alive:
        return "rf_win"
    n_hp = sum(s.hp for s in _living(nato))
    r_hp = sum(s.hp for s in _living(rf))
    n_frac = n_rem / max(1, n_start)
    r_frac = r_rem / max(1, r_start)
    if n_frac >= 0.7 and r_frac >= 0.7 and abs(n_hp - r_hp) / max(n_hp, r_hp, 1) < 0.2:
        return "nonlethal_draw"
    if n_frac <= 0.4 and r_frac <= 0.4:
        return "lethal_draw"
    if n_hp > r_hp * 1.15:
        return "nato_win"
    if r_hp > n_hp * 1.15:
        return "rf_win"
    return "nonlethal_draw"


@dataclass
class Outcome:
    outcome: str
    salvos: int
    nato_remaining: int
    rf_remaining: int
    detected_first: str


def simulate_battle(cfg: dict, u: Uniform) -> Outcome:
    nato = _spawn("nato", cfg["nato"], cfg["templates"])
    rf = _spawn("rf", cfg["rf"], cfg["templates"])
    n_start, r_start = len(nato), len(rf)
    nc, rc = crew_multiplier(cfg["natoCrewD"]), crew_multiplier(cfg["rfCrewD"])
    sea = cfg["seaState"]

    def finish(salvos, det):
        n_rem, r_rem = len(_living(nato)), len(_living(rf))
        return Outcome(_classify(n_rem, r_rem, n_start, r_start, nato, rf), salvos, n_rem, r_rem, det)

    if n_start == 0 and r_start == 0:
        return Outcome("nonlethal_draw", 0, 0, 0, "none")
    if n_start == 0 or r_start == 0:
        return finish(0, "none")

    det = _resolve_detection(nato, rf, sea, nc, rc, u)
    attempts = 0
    while det == "none" and attempts < 5:
        attempts += 1
        det = _resolve_detection(nato, rf, sea, nc, rc, u)
    if det == "none":
        return Outcome("nonlethal_draw", 0, n_start, r_start, det)

    def armed(ships):
        return [s for s in _living(ships) if s.asuw > 0]

    salvos = 0
    if det == "nato":
        _apply(_fire_salvo(armed(nato), rf, sea, nc, u))
        salvos += 1
    elif det == "rf":
        _apply(_fire_salvo(armed(rf), nato, sea, rc, u))
        salvos += 1

    while salvos < cfg["maxSalvos"] and _living(nato) and _living(rf):
        salvos += 1
        nh = _fire_salvo(armed(nato), rf, sea, nc, u)
        rh = _fire_salvo(armed(rf), nato, sea, rc, u)
        _apply(nh)
        _apply(rh)

    return finish(salvos, det)


@dataclass
class Summary:
    trials: int
    counts: dict
    outcomes: np.ndarray = field(repr=False)
    nato_remaining: np.ndarray = field(repr=False)
    rf_remaining: np.ndarray = field(repr=False)
    salvos: np.ndarray = field(repr=False)
    detected: list = field(repr=False)

    def rate(self, key: str) -> float:
        return self.counts[key] / self.trials

    def ci(self, key: str, z: float = 1.96) -> tuple[float, float]:
        p = self.rate(key)
        h = z * math.sqrt(p * (1 - p) / self.trials)
        return p - h, p + h


def run(cfg: dict, trials: int, seed: int | np.random.Generator) -> Summary:
    u = Uniform(seed)
    codes = {k: i for i, k in enumerate(OUTCOMES)}
    out = np.empty(trials, dtype=np.int8)
    nrem = np.empty(trials, dtype=np.int16)
    rrem = np.empty(trials, dtype=np.int16)
    sal = np.empty(trials, dtype=np.int16)
    det = []
    for i in range(trials):
        o = simulate_battle(cfg, u)
        out[i] = codes[o.outcome]
        nrem[i] = o.nato_remaining
        rrem[i] = o.rf_remaining
        sal[i] = o.salvos
        det.append(o.detected_first)
    counts = {k: int((out == i).sum()) for i, k in enumerate(OUTCOMES)}
    return Summary(trials, counts, out, nrem, rrem, sal, det)


def with_scaled(cfg: dict, template_id: str, stat: str, factor: float) -> dict:
    new = copy.deepcopy(cfg)
    t = new["templates"][template_id]
    v = t[stat] * factor
    if stat in ("missilePh", "pds", "ecm", "sensors", "signature"):
        v = min(1.0, max(0.0, v))
    if stat == "asuw":
        v = max(0, round(v))
    t[stat] = v
    return new


def scale_side(cfg: dict, side: str, stat: str, factor: float) -> dict:
    new = copy.deepcopy(cfg)
    for tid, t in new["templates"].items():
        if t["side"] == side:
            new = with_scaled(new, tid, stat, factor)
    return new


def merge(parts: list[Summary]) -> Summary:
    outcomes = np.concatenate([p.outcomes for p in parts])
    return Summary(
        trials=int(sum(p.trials for p in parts)),
        counts={k: int(sum(p.counts[k] for p in parts)) for k in OUTCOMES},
        outcomes=outcomes,
        nato_remaining=np.concatenate([p.nato_remaining for p in parts]),
        rf_remaining=np.concatenate([p.rf_remaining for p in parts]),
        salvos=np.concatenate([p.salvos for p in parts]),
        detected=[d for p in parts for d in p.detected],
    )


def _run_chunk(args):
    cfg, trials, seedseq = args
    return run(cfg, trials, np.random.default_rng(seedseq))


def _pool(workers):
    import multiprocessing as mp
    from concurrent.futures import ProcessPoolExecutor
    return ProcessPoolExecutor(max_workers=workers, mp_context=mp.get_context("spawn"))


def run_parallel(cfg: dict, trials: int, seed: int, workers: int | None = None, chunks: int = 8) -> Summary:
    """Split the run into a fixed number of independent PCG64 streams.

    The result depends only on (seed, chunks), not on the number of workers,
    so a run is reproducible on any machine.
    """
    import os
    workers = workers or os.cpu_count() or 1
    children = np.random.SeedSequence(seed).spawn(chunks)
    sizes = [trials // chunks + (1 if i < trials % chunks else 0) for i in range(chunks)]
    tasks = [(cfg, n, ss) for n, ss in zip(sizes, children) if n]
    if workers == 1:
        return merge([_run_chunk(t) for t in tasks])
    with _pool(workers) as ex:
        return merge(list(ex.map(_run_chunk, tasks)))


PROB_STATS = ("missilePh", "pds", "ecm", "sensors", "signature")
POS_STATS = ("damagePoints", "missileDmg")


@dataclass
class Uncertainty:
    """Spread of platform parameters around their nominal values.

    Probabilities are logit-normal, positive quantities are lognormal. Each
    parameter has a side-wide common factor (shared technology / doctrine /
    data-source error) plus an individual per-platform term, so parameters of
    one side are correlated rather than drawn independently. Medians of the
    probabilities and means of the positive quantities equal nominal values.
    """

    logit_common: float = 0.3
    logit_individual: float = 0.3
    log_common: float = 0.10
    log_individual: float = 0.15


def factor_names() -> list[tuple[str, str]]:
    return [(side, stat) for side in ("nato", "rf") for stat in PROB_STATS + POS_STATS]


def sample_config(base: dict, unc: Uncertainty, rng: np.random.Generator) -> tuple[dict, np.ndarray]:
    cfg = copy.deepcopy(base)
    names = factor_names()
    z = rng.standard_normal(len(names))
    common = dict(zip(names, z))
    for t in cfg["templates"].values():
        for stat in PROB_STATS:
            p = min(1 - 1e-3, max(1e-3, t[stat]))
            x = math.log(p / (1 - p)) + unc.logit_common * common[(t["side"], stat)] + unc.logit_individual * rng.standard_normal()
            t[stat] = 1 / (1 + math.exp(-x))
        for stat in POS_STATS:
            s2 = unc.log_common ** 2 + unc.log_individual ** 2
            e = unc.log_common * common[(t["side"], stat)] + unc.log_individual * rng.standard_normal()
            t[stat] = t[stat] * math.exp(e - s2 / 2)
    return cfg, z


def _epistemic_task(args):
    base, unc, inner, seedseq = args
    rng = np.random.default_rng(seedseq)
    cfg, z = sample_config(base, unc, rng)
    s = run(cfg, inner, rng)
    return s.rate("nato_win"), s.rate("rf_win"), s.rate("lethal_draw"), z


def run_epistemic(base: dict, unc: Uncertainty, outer: int, inner: int, seed: int, workers: int | None = None) -> dict:
    """Nested Monte Carlo: outer loop over parameter sets, inner loop over battles."""
    import os
    workers = workers or os.cpu_count() or 1
    children = np.random.SeedSequence(seed).spawn(outer)
    tasks = [(base, unc, inner, ss) for ss in children]
    if workers == 1:
        res = [_epistemic_task(t) for t in tasks]
    else:
        with _pool(workers) as ex:
            res = list(ex.map(_epistemic_task, tasks, chunksize=max(1, outer // (workers * 8))))
    return {
        "nato": np.array([r[0] for r in res]),
        "rf": np.array([r[1] for r in res]),
        "lethal": np.array([r[2] for r in res]),
        "factors": np.array([r[3] for r in res]),
        "names": factor_names(),
        "inner": inner,
    }


def spearman(x: np.ndarray, y: np.ndarray) -> float:
    rx = np.argsort(np.argsort(x))
    ry = np.argsort(np.argsort(y))
    return float(np.corrcoef(rx, ry)[0, 1])
