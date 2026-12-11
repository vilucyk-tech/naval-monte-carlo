"""Nested Monte Carlo and sensitivity analysis for mechanics v2.

Usage: python notebooks/epistemic_v2.py [outer] [inner] [seed]
Defaults reproduce the README table: 1000 parameter sets x 2000 battles,
seed 20261211, default scenario with NATO crew d = 0.2 and d = 0 on the
same parameter sets.
"""

import sys
import time

import numpy as np

import naval_mc as m
import naval_mc_v2 as v


def pct(x, a):
    return 100 * np.quantile(x, a)


def main(outer=1000, inner=2000, seed=20261211):
    base = m.default_config()
    d0 = m.default_config()
    d0["natoCrewD"] = 0.0
    t = time.time()
    r = v.run_epistemic_v2([base, d0], outer, inner, seed)
    print(f"outer {outer}, inner {inner}, seed {seed}, {time.time() - t:.0f} s")
    for j, label in enumerate(("NATO d=0.2, RF d=0", "both d=0")):
        print(f"\n{label}")
        for k in ("nato", "rf", "lethal", "nonlethal"):
            x = r[k][:, j]
            aleat = np.sqrt(np.mean(x * (1 - x)) / inner)
            epi = np.sqrt(max(0.0, x.var(ddof=1) - aleat**2))
            print(f"  {k:9s} P10 {pct(x, .1):5.1f}  P50 {pct(x, .5):5.1f}  P90 {pct(x, .9):5.1f}  "
                  f"epistemic SD {100 * epi:4.1f}  aleatory SD {100 * aleat:3.1f}")
        diff = r["nato"][:, j] - r["rf"][:, j]
        print(f"  P(NATO > RF) = {np.mean(diff > 0):.2f}")
    crew = r["nato"][:, 0] - r["nato"][:, 1]
    print(f"\ncrew d=0.2 vs 0, NATO win: median {100 * np.median(crew):.1f} pp, "
          f"P5-P95 {pct(crew, .05):.1f}..{pct(crew, .95):.1f}, positive in {np.mean(crew > 0):.0%}")
    y = r["nato"][:, 0] - r["rf"][:, 0]
    X = r["X"]
    pr, s1 = v.prcc(X, y), v.first_order(X, y)
    floor = v.first_order_null(len(y))
    print(f"\nsensitivity of NATO - RF (base); S1 bias floor {floor:.3f}")
    for i in np.argsort(-np.abs(pr)):
        print(f"  {v.FACTORS[i].name:24s} PRCC {pr[i]:+.2f}  S1 {max(0.0, s1[i] - floor):.3f}  ({v.FACTORS[i].source})")


if __name__ == "__main__":
    main(*[int(a) for a in sys.argv[1:4]])
