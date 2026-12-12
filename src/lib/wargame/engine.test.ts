import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  accumulate,
  defaultConfig,
  emptySummary,
  simulateBattle,
  type BattleConfig,
  type BattleOutcome,
  type CrewEffect,
  type MonteCarloSummary,
  type Rng,
} from "./engine.ts";
import {
  DEFAULT_V2_PARAMS,
  MISSILES,
  V2_PROFILES,
  missileDamage,
  stayingPower,
} from "./engine-v2.ts";

function seeded(seed: number): Rng {
  let a = 0x9e3779b9;
  let b = seed >>> 0;
  let c = (seed ^ 0xdeadbeef) >>> 0;
  let d = 1;
  const next = () => {
    a >>>= 0;
    b >>>= 0;
    c >>>= 0;
    d >>>= 0;
    let t = (a + b) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = (c << 21) | (c >>> 11);
    d = (d + 1) | 0;
    t = (t + d) | 0;
    c = (c + t) | 0;
    return (t >>> 0) / 4294967296;
  };
  for (let i = 0; i < 20; i++) next();
  return next;
}

function run(cfg: BattleConfig, trials: number, seed: number): MonteCarloSummary {
  const rng = seeded(seed);
  let summary = emptySummary();
  for (let i = 0; i < trials; i++) {
    summary = accumulate(summary, simulateBattle(cfg, rng));
  }
  return summary;
}

function diffZ(s: MonteCarloSummary): number {
  const p1 = s.natoWinRate;
  const p2 = s.rfWinRate;
  const se = Math.sqrt((p1 + p2 - (p1 - p2) ** 2) / s.trials);
  return se === 0 ? 0 : (p1 - p2) / se;
}

function mirrorConfig(count: number, natoCrewD: CrewEffect = 0, rfCrewD: CrewEffect = 0): BattleConfig {
  const cfg = defaultConfig();
  const b = cfg.templates.burke;
  cfg.templates = {
    ...cfg.templates,
    gorshkov: {
      ...cfg.templates.gorshkov,
      damagePoints: b.damagePoints,
      asuw: b.asuw,
      missilePh: b.missilePh,
      missileDmg: b.missileDmg,
      pds: b.pds,
      ecm: b.ecm,
      sensors: b.sensors,
      signature: b.signature,
    },
  };
  cfg.nato = [{ templateId: "burke", count }];
  cfg.rf = [{ templateId: "gorshkov", count }];
  cfg.natoCrewD = natoCrewD;
  cfg.rfCrewD = rfCrewD;
  return cfg;
}

function headcount(cfg: BattleConfig, side: "nato" | "rf"): number {
  return cfg[side].reduce((s, l) => s + Math.min(10, Math.max(0, Math.floor(l.count))), 0);
}

function assertConsistent(o: BattleOutcome, cfg: BattleConfig) {
  const natoStart = headcount(cfg, "nato");
  const rfStart = headcount(cfg, "rf");
  assert.ok(o.natoRemaining >= 0 && o.natoRemaining <= natoStart);
  assert.ok(o.rfRemaining >= 0 && o.rfRemaining <= rfStart);
  assert.equal(o.natoSunk, natoStart - o.natoRemaining);
  assert.equal(o.rfSunk, rfStart - o.rfRemaining);
  assert.equal(o.natoAlive, o.natoRemaining > 0);
  assert.equal(o.rfAlive, o.rfRemaining > 0);
  assert.ok(o.salvos >= 0 && o.salvos <= cfg.maxSalvos);
  if (o.natoAlive && !o.rfAlive) assert.equal(o.outcomeClass, "nato_win");
  if (o.rfAlive && !o.natoAlive) assert.equal(o.outcomeClass, "rf_win");
  if (!o.natoAlive && !o.rfAlive && natoStart + rfStart > 0) {
    assert.equal(o.outcomeClass, "lethal_draw");
  }
  const expectedWinner =
    o.outcomeClass === "nato_win" ? "nato" : o.outcomeClass === "rf_win" ? "rf" : "draw";
  assert.equal(o.winner, expectedWinner);
  if (o.detectedFirst === "none") {
    assert.equal(o.salvos, 0);
    assert.equal(o.natoSunk + o.rfSunk, 0);
  }
}

describe("simulateBattle — reproducibility", () => {
  it("the same seed gives the same sequence of outcomes", () => {
    const cfg = defaultConfig();
    const a = seeded(20261211);
    const b = seeded(20261211);
    for (let i = 0; i < 300; i++) {
      assert.deepEqual(simulateBattle(cfg, a), simulateBattle(cfg, b));
    }
  });

  it("different seeds give different summaries", () => {
    const a = run(defaultConfig(), 500, 1);
    const b = run(defaultConfig(), 500, 2);
    assert.notDeepEqual(
      [a.natoWins, a.rfWins, a.lethalDraws, a.avgSalvos],
      [b.natoWins, b.rfWins, b.lethalDraws, b.avgSalvos],
    );
  });

  it("does not mutate the config or its templates", () => {
    const cfg = defaultConfig();
    const before = JSON.stringify(cfg);
    run(cfg, 200, 3);
    assert.equal(JSON.stringify(cfg), before);
  });
});

describe("simulateBattle — invariants", () => {
  it("every outcome is internally consistent across random scenarios", () => {
    const rng = seeded(77);
    const crews: CrewEffect[] = [0, 0.2, 0.8, 2.25];
    for (let i = 0; i < 3000; i++) {
      const cfg = defaultConfig();
      cfg.nato = cfg.nato.map((l) => ({ ...l, count: Math.floor(rng() * 4) }));
      cfg.rf = cfg.rf.map((l) => ({ ...l, count: Math.floor(rng() * 4) }));
      cfg.seaState = rng();
      cfg.maxSalvos = 1 + Math.floor(rng() * 10);
      cfg.natoCrewD = crews[Math.floor(rng() * 4)]!;
      cfg.rfCrewD = crews[Math.floor(rng() * 4)]!;
      assertConsistent(simulateBattle(cfg, rng), cfg);
    }
  });

  it("an unopposed side wins without firing", () => {
    const rng = seeded(5);
    const natoOnly = defaultConfig();
    natoOnly.rf = natoOnly.rf.map((l) => ({ ...l, count: 0 }));
    const rfOnly = defaultConfig();
    rfOnly.nato = rfOnly.nato.map((l) => ({ ...l, count: 0 }));
    for (let i = 0; i < 50; i++) {
      const n = simulateBattle(natoOnly, rng);
      assert.equal(n.outcomeClass, "nato_win");
      assert.equal(n.salvos, 0);
      assert.equal(n.natoSunk, 0);
      const r = simulateBattle(rfOnly, rng);
      assert.equal(r.outcomeClass, "rf_win");
      assert.equal(r.salvos, 0);
      assert.equal(r.rfSunk, 0);
    }
  });

  it("two empty forces are a non-lethal draw", () => {
    const cfg = defaultConfig();
    cfg.nato = cfg.nato.map((l) => ({ ...l, count: 0 }));
    cfg.rf = cfg.rf.map((l) => ({ ...l, count: 0 }));
    const o = simulateBattle(cfg, seeded(9));
    assert.equal(o.outcomeClass, "nonlethal_draw");
    assert.equal(o.salvos, 0);
  });

  it("caps each force line at ten units", () => {
    const cfg = defaultConfig();
    cfg.nato = [{ templateId: "burke", count: 25 }];
    cfg.rf = [{ templateId: "tu22", count: 1 }];
    const s = run(cfg, 300, 11);
    assert.ok(s.natoRemainingHist.slice(11).every((c) => c === 0));
    assert.equal(s.natoRemainingHist.reduce((a, b) => a + b, 0), s.trials);
  });

  it("ignores templates assigned to the wrong side", () => {
    const cfg = defaultConfig();
    cfg.nato = [{ templateId: "gorshkov", count: 3 }];
    const o = simulateBattle(cfg, seeded(12));
    assert.equal(o.outcomeClass, "rf_win");
    assert.equal(o.natoRemaining, 0);
    assert.equal(o.natoSunk, 0);
  });
});

describe("accumulate", () => {
  it("keeps counts, rates and histograms in step with the trial count", () => {
    const s = run(defaultConfig(), 2000, 21);
    assert.equal(s.trials, 2000);
    assert.equal(s.natoWins + s.rfWins + s.nonlethalDraws + s.lethalDraws, s.trials);
    assert.equal(s.natoWinRate, s.natoWins / s.trials);
    assert.equal(s.rfWinRate, s.rfWins / s.trials);
    assert.equal(s.natoAdvantage, (s.natoWins - s.rfWins) / s.trials);
    assert.equal(s.natoRemainingHist.reduce((a, b) => a + b, 0), s.trials);
    assert.equal(s.rfRemainingHist.reduce((a, b) => a + b, 0), s.trials);
    assert.ok(s.natoSurvivalRate >= 0 && s.natoSurvivalRate <= 1 + 1e-12);
    assert.ok(s.rfSurvivalRate >= 0 && s.rfSurvivalRate <= 1 + 1e-12);
    assert.ok(s.recent.length <= 12);
  });

  it("agrees with a direct recount of the same outcomes", () => {
    const cfg = defaultConfig();
    const rng = seeded(22);
    const outcomes = Array.from({ length: 1500 }, () => simulateBattle(cfg, rng));
    const s = outcomes.reduce(accumulate, emptySummary());
    const survived = outcomes.filter((o) => o.natoAlive).length;
    const meanSalvos = outcomes.reduce((a, o) => a + o.salvos, 0) / outcomes.length;
    assert.ok(Math.abs(s.natoSurvivalRate - survived / outcomes.length) < 1e-9);
    assert.ok(Math.abs(s.avgSalvos - meanSalvos) < 1e-9);
    assert.deepEqual(s.recent[0], outcomes.at(-1));
  });
});

describe("Monte Carlo — statistical properties", () => {
  for (const n of [1, 4]) {
    it(`identical ${n}×${n} forces give equal win rates (|z| < 4)`, () => {
      const s = run(mirrorConfig(n), 20000, 1000 + n);
      const z = diffZ(s);
      assert.ok(Math.abs(z) < 4, `NATO ${s.natoWinRate} vs RF ${s.rfWinRate}, z = ${z.toFixed(2)}`);
      const detect = (s.natoFirstDetect - s.rfFirstDetect) / s.trials;
      assert.ok(Math.abs(detect) < 0.02, `detection asymmetry ${detect}`);
    });
  }

  it("swapping crew quality between sides mirrors the result", () => {
    const a = run(mirrorConfig(3, 0.8, 0), 20000, 31);
    const b = run(mirrorConfig(3, 0, 0.8), 20000, 32);
    const diff = a.natoWinRate - b.rfWinRate;
    const se = Math.sqrt(
      (a.natoWinRate * (1 - a.natoWinRate) + b.rfWinRate * (1 - b.rfWinRate)) / 20000,
    );
    assert.ok(Math.abs(diff / se) < 4, `${a.natoWinRate} vs ${b.rfWinRate}`);
  });

  it("better NATO crews never lower the NATO win rate", () => {
    const rates = ([0, 0.2, 0.8, 2.25] as const).map((d) => {
      const cfg = defaultConfig();
      cfg.natoCrewD = d;
      cfg.rfCrewD = 0;
      return run(cfg, 10000, 41).natoWinRate;
    });
    for (let i = 1; i < rates.length; i++) {
      assert.ok(rates[i]! > rates[i - 1]!, `rates ${rates.join(", ")}`);
    }
  });

  it("adding ships to one side does not hurt it", () => {
    const small = mirrorConfig(2);
    const big = mirrorConfig(2);
    big.nato = [{ templateId: "burke", count: 4 }];
    const s1 = run(small, 10000, 51);
    const s2 = run(big, 10000, 52);
    assert.ok(s2.natoWinRate > s1.natoWinRate + 0.05);
  });

  it("two halves of a run agree within their standard error", () => {
    const first = run(defaultConfig(), 10000, 61);
    const second = run(defaultConfig(), 10000, 62);
    const p = (first.natoWinRate + second.natoWinRate) / 2;
    const se = Math.sqrt((2 * p * (1 - p)) / 10000);
    assert.ok(Math.abs(first.natoWinRate - second.natoWinRate) < 4 * se);
  });

  it("the 95% interval covers the reference value about 95% of the time", () => {
    const reference = run(defaultConfig(), 100000, 70).natoWinRate;
    const reps = 200;
    let covered = 0;
    for (let k = 0; k < reps; k++) {
      const s = run(defaultConfig(), 1000, 7000 + k);
      const half = 1.96 * Math.sqrt((s.natoWinRate * (1 - s.natoWinRate)) / s.trials);
      if (Math.abs(s.natoWinRate - reference) <= half) covered++;
    }
    const rate = covered / reps;
    assert.ok(rate > 0.88 && rate < 0.995, `coverage ${rate}`);
  });
});


function v2(cfg: BattleConfig): BattleConfig {
  return { ...cfg, mechanics: "v2" };
}

function v2MirrorConfig(count: number, natoCrewD: CrewEffect = 0, rfCrewD: CrewEffect = 0): BattleConfig {
  const cfg = v2(mirrorConfig(count, natoCrewD, rfCrewD));
  cfg.v2 = { profiles: { gorshkov: V2_PROFILES.burke } };
  return cfg;
}

function randomScenario(rng: Rng): BattleConfig {
  const crews: CrewEffect[] = [0, 0.2, 0.8, 2.25];
  const cfg = v2(defaultConfig());
  cfg.nato = cfg.nato.map((l) => ({ ...l, count: Math.floor(rng() * 4) }));
  cfg.rf = cfg.rf.map((l) => ({ ...l, count: Math.floor(rng() * 4) }));
  cfg.seaState = rng();
  cfg.maxSalvos = 1 + Math.floor(rng() * 10);
  cfg.natoCrewD = crews[Math.floor(rng() * 4)]!;
  cfg.rfCrewD = crews[Math.floor(rng() * 4)]!;
  return cfg;
}

describe("mechanics v1 — regression", () => {
  it("an explicit v1 flag reproduces the default engine draw for draw", () => {
    const base = defaultConfig();
    const flagged: BattleConfig = { ...defaultConfig(), mechanics: "v1" };
    const a = seeded(20261211);
    const b = seeded(20261211);
    for (let i = 0; i < 500; i++) {
      assert.deepEqual(simulateBattle(base, a), simulateBattle(flagged, b));
    }
  });
});

describe("mechanics v2 — calibration helpers", () => {
  it("a Harpoon hit is the unit of damage and heavier missiles do more", () => {
    assert.ok(Math.abs(missileDamage(MISSILES.harpoon) - 1) < 1e-12);
    assert.ok(missileDamage(MISSILES.nsm) < missileDamage(MISSILES.exocet));
    assert.ok(missileDamage(MISSILES.exocet) < missileDamage(MISSILES.kalibr));
    assert.ok(missileDamage(MISSILES.oniks) < missileDamage(MISSILES.kh22));
  });

  it("staying power grows with displacement as its cube root", () => {
    const small = { ...V2_PROFILES.burke, displacementT: 1000 };
    const large = { ...V2_PROFILES.burke, displacementT: 8000 };
    assert.ok(Math.abs(stayingPower(large) / stayingPower(small) - 2) < 1e-9);
  });

  it("one Harpoon-class hit usually puts a destroyer out of action", () => {
    const s = stayingPower(V2_PROFILES.burke, DEFAULT_V2_PARAMS);
    assert.ok(s > 1 && s < 1.5, `Burke staying power ${s}`);
  });
});

describe("mechanics v2 — reproducibility and invariants", () => {
  it("the same seed gives the same sequence of outcomes", () => {
    const cfg = v2(defaultConfig());
    const a = seeded(20261211);
    const b = seeded(20261211);
    for (let i = 0; i < 300; i++) {
      assert.deepEqual(simulateBattle(cfg, a), simulateBattle(cfg, b));
    }
  });

  it("does not mutate the config, its templates or the shared profiles", () => {
    const cfg = v2(defaultConfig());
    const before = JSON.stringify(cfg);
    const profiles = JSON.stringify(V2_PROFILES);
    run(cfg, 300, 3);
    assert.equal(JSON.stringify(cfg), before);
    assert.equal(JSON.stringify(V2_PROFILES), profiles);
  });

  it("every outcome is internally consistent across random scenarios", () => {
    const rng = seeded(78);
    for (let i = 0; i < 3000; i++) {
      const cfg = randomScenario(rng);
      assertConsistent(simulateBattle(cfg, rng), cfg);
    }
  });

  it("an unopposed side wins without firing and empty forces draw", () => {
    const rng = seeded(6);
    const natoOnly = v2(defaultConfig());
    natoOnly.rf = natoOnly.rf.map((l) => ({ ...l, count: 0 }));
    const n = simulateBattle(natoOnly, rng);
    assert.equal(n.outcomeClass, "nato_win");
    assert.equal(n.salvos, 0);
    const empty = v2(defaultConfig());
    empty.nato = empty.nato.map((l) => ({ ...l, count: 0 }));
    empty.rf = empty.rf.map((l) => ({ ...l, count: 0 }));
    assert.equal(simulateBattle(empty, rng).outcomeClass, "nonlethal_draw");
  });

  it("anti-ship missiles never hit submarines or aircraft", () => {
    const cfg = v2(defaultConfig());
    cfg.nato = [{ templateId: "virginia", count: 2 }];
    cfg.rf = [{ templateId: "tu22", count: 3 }];
    const s = run(cfg, 2000, 13);
    assert.equal(s.nonlethalDraws, s.trials);
  });

  it("submarines are lost only to ASW after revealing themselves", () => {
    const cfg = v2(defaultConfig());
    cfg.nato = [{ templateId: "burke", count: 1 }];
    cfg.rf = [{ templateId: "kilo", count: 1 }];
    const withAsw = run(cfg, 5000, 14);
    assert.ok(withAsw.rfSurvivalRate < 1);
    const noAsw = { ...cfg, v2: { params: { subExposure: 0 } } };
    assert.equal(run(noAsw, 2000, 15).rfSurvivalRate, 1);
  });

  it("a surprised defender takes more hits than an alert one", () => {
    const cfg = v2(defaultConfig());
    cfg.nato = [{ templateId: "p8", count: 2 }];
    cfg.rf = [{ templateId: "grigorovich", count: 1 }];
    cfg.maxSalvos = 1;
    const alert = run({ ...cfg, templates: { ...cfg.templates, grigorovich: { ...cfg.templates.grigorovich, sensors: 1 } } }, 10000, 16);
    const blind = run({ ...cfg, templates: { ...cfg.templates, grigorovich: { ...cfg.templates.grigorovich, sensors: 0 } } }, 10000, 16);
    assert.ok(blind.rfSurvivalRate < alert.rfSurvivalRate - 0.05, `${blind.rfSurvivalRate} vs ${alert.rfSurvivalRate}`);
  });
});

describe("mechanics v2 — statistical properties", () => {
  for (const n of [1, 4]) {
    it(`identical ${n}×${n} forces give equal win rates (|z| < 4)`, () => {
      const s = run(v2MirrorConfig(n), 20000, 2000 + n);
      const z = diffZ(s);
      assert.ok(Math.abs(z) < 4, `NATO ${s.natoWinRate} vs RF ${s.rfWinRate}, z = ${z.toFixed(2)}`);
    });
  }

  it("swapping crew quality between sides mirrors the result", () => {
    const a = run(v2MirrorConfig(3, 0.8, 0), 20000, 33);
    const b = run(v2MirrorConfig(3, 0, 0.8), 20000, 34);
    const diff = a.natoWinRate - b.rfWinRate;
    const se = Math.sqrt(
      (a.natoWinRate * (1 - a.natoWinRate) + b.rfWinRate * (1 - b.rfWinRate)) / 20000,
    );
    assert.ok(Math.abs(diff / se) < 4, `${a.natoWinRate} vs ${b.rfWinRate}`);
  });

  it("better NATO crews never lower the NATO win rate", () => {
    const rates = ([0, 0.2, 0.8, 2.25] as const).map((d) => {
      const cfg = v2(defaultConfig());
      cfg.natoCrewD = d;
      return run(cfg, 10000, 42).natoWinRate;
    });
    for (let i = 1; i < rates.length; i++) {
      assert.ok(rates[i]! > rates[i - 1]!, `rates ${rates.join(", ")}`);
    }
  });

  it("adding ships to one side does not hurt it", () => {
    const small = v2MirrorConfig(2);
    const big = v2MirrorConfig(2);
    big.nato = [{ templateId: "burke", count: 4 }];
    assert.ok(run(big, 10000, 53).natoWinRate > run(small, 10000, 54).natoWinRate + 0.05);
  });

  it("more interceptor channels never make a ship easier to kill", () => {
    const base = v2MirrorConfig(2);
    const strong: BattleConfig = { ...base, v2: { profiles: { ...base.v2!.profiles, burke: { ...V2_PROFILES.burke, channels: 6 } } } };
    assert.ok(run(strong, 10000, 55).natoWinRate > run(base, 10000, 56).natoWinRate);
  });
});
