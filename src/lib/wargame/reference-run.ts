import {
  accumulate,
  defaultConfig,
  emptySummary,
  simulateBattle,
  type BattleConfig,
  type CrewEffect,
  type Mechanics,
} from "./engine.ts";

function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const N = 200_000;
const SEED = 20261211;
const cases: [string, CrewEffect][] = [
  ["NATO d = 0,2, РФ d = 0", 0.2],
  ["обидва d = 0", 0],
  ["NATO d = 0,8, РФ d = 0", 0.8],
];
const pct = (p: number) =>
  `${(100 * p).toFixed(1)}% ± ${(196 * Math.sqrt((p * (1 - p)) / N)).toFixed(1)}`;

for (const mechanics of ["v1", "v2"] as Mechanics[]) {
  console.log(`\nmechanics ${mechanics}, N = ${N}, seed ${SEED}, mulberry32, sequential`);
  for (const [label, d] of cases) {
    const cfg: BattleConfig = { ...defaultConfig(), mechanics, natoCrewD: d };
    const rng = mulberry32(SEED);
    let s = emptySummary();
    for (let i = 0; i < N; i++) s = accumulate(s, simulateBattle(cfg, rng));
    console.log(
      `| ${label} | ${pct(s.natoWinRate)} | ${pct(s.rfWinRate)} | ${(100 * s.nonlethalDrawRate).toFixed(1)}% | ${(100 * s.lethalDrawRate).toFixed(1)}% |`,
    );
  }
}
