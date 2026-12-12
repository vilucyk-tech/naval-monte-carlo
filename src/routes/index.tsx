import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Play, RotateCcw, Square } from "lucide-react";
import { FieldCanvas } from "@/components/wargame/field-canvas";
import { ForceEditor } from "@/components/wargame/force-editor";
import { RemainingHistogram } from "@/components/wargame/histogram";
import { OddsPanel } from "@/components/wargame/odds-panel";
import {
  accumulate,
  defaultConfig,
  emptySummary,
  forceHeadcount,
  simulateBattle,
  type BattleConfig,
  type BattleOutcome,
  type CrewEffect,
  type ForceLine,
  type Mechanics,
  type MonteCarloSummary,
  type SideId,
} from "@/lib/wargame/engine";
import { cn } from "@/lib/utils";

const CREW_OPTIONS: { value: CrewEffect; label: string }[] = [
  { value: 0, label: "d=0 (без ефекту)" },
  { value: 0.2, label: "d=0.2 (малий)" },
  { value: 0.8, label: "d=0.8 (великий)" },
  { value: 2.25, label: "d=2.25 (~95%)" },
];

const MECHANICS_OPTIONS: { value: Mechanics; label: string }[] = [
  { value: "v1", label: "v1 (класична)" },
  { value: "v2", label: "v2 (доказова)" },
];

export const Route = createFileRoute("/")({ component: Home });

const BATCH = 60;
const TARGET_TRIALS = 5000;

function Home() {
  const [config, setConfig] = useState<BattleConfig>(() => defaultConfig());
  const [summary, setSummary] = useState<MonteCarloSummary>(() => emptySummary());
  const [running, setRunning] = useState(false);
  const [last, setLast] = useState<BattleOutcome | undefined>();
  const [target, setTarget] = useState(TARGET_TRIALS);
  const configRef = useRef(config);
  const summaryRef = useRef(summary);
  const targetRef = useRef(target);
  const runningRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  configRef.current = config;
  summaryRef.current = summary;
  targetRef.current = target;

  useEffect(() => {
    return () => {
      runningRef.current = false;
      if (timerRef.current != null) clearTimeout(timerRef.current);
    };
  }, []);

  /** Invalidate accumulated odds when the scenario changes mid-session. */
  function invalidateResults() {
    if (summaryRef.current.trials === 0 && !last) return;
    stop();
    const empty = emptySummary();
    summaryRef.current = empty;
    setSummary(empty);
    setLast(undefined);
  }

  function updateSide(side: SideId, lines: ForceLine[]) {
    invalidateResults();
    setConfig((c) =>
      side === "nato" ? { ...c, nato: lines } : { ...c, rf: lines },
    );
  }

  function clearTimer() {
    if (timerRef.current != null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  function reset() {
    stop();
    const empty = emptySummary();
    summaryRef.current = empty;
    setSummary(empty);
    setLast(undefined);
  }

  function stop() {
    runningRef.current = false;
    setRunning(false);
    clearTimer();
  }

  function runBatch() {
    if (!runningRef.current) return;

    let next = summaryRef.current;
    let latest: BattleOutcome | undefined;
    const cfg = configRef.current;
    const goal = targetRef.current;
    const room = Math.max(0, goal - next.trials);
    const n = Math.min(BATCH, room);

    for (let i = 0; i < n; i++) {
      latest = simulateBattle(cfg);
      next = accumulate(next, latest);
    }

    summaryRef.current = next;
    if (latest) setLast(latest);
    setSummary(next);

    if (!runningRef.current || next.trials >= goal) {
      stop();
      return;
    }

    timerRef.current = setTimeout(runBatch, 0);
  }

  function start() {
    const cfg = configRef.current;
    if (forceHeadcount(cfg.nato) === 0 || forceHeadcount(cfg.rf) === 0) {
      return;
    }

    clearTimer();

    if (summaryRef.current.trials >= targetRef.current) {
      const empty = emptySummary();
      summaryRef.current = empty;
      setSummary(empty);
      setLast(undefined);
    }

    runningRef.current = true;
    setRunning(true);
    timerRef.current = setTimeout(runBatch, 0);
  }

  const canRun =
    forceHeadcount(config.nato) > 0 && forceHeadcount(config.rf) > 0;

  return (
    <main className="mx-auto min-h-dvh max-w-6xl overflow-x-hidden px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-6 anim-rise sm:mb-8">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-accent">
          Monte Carlo · Harpoon-style
        </p>
        <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-muted">
          НАТО vs РФ
        </p>
        <h1 className="mt-1 font-display text-5xl font-bold tracking-tight text-ink sm:text-6xl">
          Contact
        </h1>
        <p className="mt-2 max-w-2xl text-base text-muted sm:text-lg">
          Скрипт оцінки шансів морського контакту: виявлення → залп ПЧР → ППО/РЕБ
          → пошкодження. Результати в операційних метриках (перемога / нелетальна
          нічия / летальна нічия / виживання), з якістю екіпажу як Cohen&apos;s{" "}
          <em>d</em>.
        </p>
      </header>

      <div className="mb-5">
        <FieldCanvas
          config={config}
          summary={summary}
          last={last}
          running={running}
        />
      </div>

      <div className="mb-5 flex flex-col gap-3 rounded-[var(--radius-lg)] border border-line bg-surface p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-5">
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex flex-wrap items-center gap-3 text-sm text-muted">
            <span className="font-display font-semibold uppercase tracking-wide text-ink">
              Прогонів
            </span>
            <select
              className="h-11 rounded-[var(--radius-sm)] border border-line bg-surface-raised px-3 font-mono text-ink"
              value={target}
              disabled={running}
              onChange={(e) => setTarget(Number(e.target.value))}
            >
              <option value={500}>500</option>
              <option value={2000}>2 000</option>
              <option value={5000}>5 000</option>
              <option value={10000}>10 000</option>
              <option value={50000}>50 000</option>
              <option value={100000}>100 000</option>
            </select>
          </label>

          <label className="flex flex-wrap items-center gap-3 text-sm text-muted">
            <span className="font-display font-semibold uppercase tracking-wide text-ink">
              Хвилювання
            </span>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              disabled={running}
              value={Math.round(config.seaState * 100)}
              onChange={(e) => {
                invalidateResults();
                setConfig((c) => ({
                  ...c,
                  seaState: Number(e.target.value) / 100,
                }));
              }}
              className="w-28 accent-accent"
              aria-label="Стан моря"
            />
            <span className="font-mono text-xs tabular-nums text-faint">
              {(config.seaState * 100).toFixed(0)}%
            </span>
          </label>

          <label className="flex flex-wrap items-center gap-2 text-sm text-muted">
            <span className="font-display font-semibold uppercase tracking-wide text-ink">
              Механіка
            </span>
            <select
              className="h-11 max-w-[11rem] rounded-[var(--radius-sm)] border border-line bg-surface-raised px-2 font-mono text-xs text-ink"
              value={config.mechanics ?? "v1"}
              disabled={running}
              onChange={(e) => {
                invalidateResults();
                setConfig((c) => ({
                  ...c,
                  mechanics: e.target.value as Mechanics,
                }));
              }}
            >
              {MECHANICS_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-wrap items-center gap-2 text-sm text-muted">
            <span className="font-display font-semibold uppercase tracking-wide text-nato">
              Екіпаж НАТО
            </span>
            <select
              className="h-11 max-w-[11rem] rounded-[var(--radius-sm)] border border-line bg-surface-raised px-2 font-mono text-xs text-ink"
              value={config.natoCrewD}
              disabled={running}
              onChange={(e) => {
                invalidateResults();
                setConfig((c) => ({
                  ...c,
                  natoCrewD: Number(e.target.value) as CrewEffect,
                }));
              }}
            >
              {CREW_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-wrap items-center gap-2 text-sm text-muted">
            <span className="font-display font-semibold uppercase tracking-wide text-rf">
              Екіпаж РФ
            </span>
            <select
              className="h-11 max-w-[11rem] rounded-[var(--radius-sm)] border border-line bg-surface-raised px-2 font-mono text-xs text-ink"
              value={config.rfCrewD}
              disabled={running}
              onChange={(e) => {
                invalidateResults();
                setConfig((c) => ({
                  ...c,
                  rfCrewD: Number(e.target.value) as CrewEffect,
                }));
              }}
            >
              {CREW_OPTIONS.map((o) => (
                <option key={`rf-${o.value}`} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap gap-2">
          {!running ? (
            <button
              type="button"
              disabled={!canRun}
              onClick={start}
              className={cn(
                "inline-flex h-11 items-center gap-2 rounded-[var(--radius-md)] px-5 font-display text-lg font-semibold uppercase tracking-wide transition",
                "bg-accent text-accent-fg hover:brightness-110 disabled:opacity-40",
              )}
            >
              <Play className="size-4" strokeWidth={2.5} />
              Запустити
            </button>
          ) : (
            <button
              type="button"
              onClick={stop}
              className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-md)] border border-line bg-surface-raised px-5 font-display text-lg font-semibold uppercase tracking-wide text-ink transition hover:border-line-strong"
            >
              <Square className="size-4" strokeWidth={2.5} />
              Стоп
            </button>
          )}
          <button
            type="button"
            onClick={reset}
            disabled={running || summary.trials === 0}
            className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-md)] border border-line bg-surface-raised px-4 font-display text-lg font-semibold uppercase tracking-wide text-ink transition hover:border-line-strong disabled:opacity-40"
          >
            <RotateCcw className="size-4" strokeWidth={2.5} />
            Скинути
          </button>
        </div>
      </div>

      <div className="mb-5 grid gap-4 lg:grid-cols-2">
        <ForceEditor
          side="nato"
          config={config}
          onChange={updateSide}
          disabled={running}
        />
        <ForceEditor
          side="rf"
          config={config}
          onChange={updateSide}
          disabled={running}
        />
      </div>

      <div className="flex flex-col gap-4">
        <OddsPanel summary={summary} running={running} />
        <RemainingHistogram summary={summary} />
      </div>

      <footer className="mt-8 border-t border-line pt-4 text-sm text-faint">
        Контакт у дусі Harpoon + операційні метрики Monte Carlo (перемога /
        нелетальна нічия / летальна нічия / виживання; якість екіпажу як
        Cohen&apos;s <em>d</em>). Навчальний скрипт — не офіційні таблиці й не
        прогноз реального бою.
      </footer>
    </main>
  );
}
