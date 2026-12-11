import type { MonteCarloSummary } from "@/lib/wargame/engine";
import { cn } from "@/lib/utils";

type Props = {
  summary: MonteCarloSummary;
  running: boolean;
};

function pct(n: number): string {
  return `${(n * 100).toFixed(1)}%`;
}

export function OddsPanel({ summary, running }: Props) {
  const hasData = summary.trials > 0;
  const nato = hasData ? summary.natoWinRate : 0.25;
  const nonlethal = hasData ? summary.nonlethalDrawRate : 0.25;
  const lethal = hasData ? summary.lethalDrawRate : 0.25;
  const rf = hasData ? summary.rfWinRate : 0.25;
  const natoDetect = hasData
    ? summary.natoFirstDetect / summary.trials
    : 0;
  const rfDetect = hasData ? summary.rfFirstDetect / summary.trials : 0;

  return (
    <section className="rounded-[var(--radius-lg)] border border-line bg-surface p-4 sm:p-5 anim-rise">
      <header className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-muted">
            Monte Carlo · операційні метрики
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Результати контакту
          </h2>
        </div>
        <p
          className={cn(
            "font-mono text-sm tabular-nums text-muted",
            running && "anim-pulse-run text-accent",
          )}
        >
          {summary.trials.toLocaleString("uk-UA")} прогонів
        </p>
      </header>

      <div className="mb-3 h-4 overflow-hidden rounded-full bg-bg-deep">
        <div className="flex h-full w-full">
          <div
            className="h-full bg-nato transition-[width] duration-300 ease-out"
            style={{ width: `${nato * 100}%` }}
          />
          <div
            className="h-full bg-warn/55 transition-[width] duration-300 ease-out"
            style={{ width: `${nonlethal * 100}%` }}
          />
          <div
            className="h-full bg-ink/45 transition-[width] duration-300 ease-out"
            style={{ width: `${lethal * 100}%` }}
          />
          <div
            className="h-full bg-rf transition-[width] duration-300 ease-out"
            style={{ width: `${rf * 100}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat
          label="НАТО перемагає"
          value={hasData ? pct(summary.natoWinRate) : "—"}
          className="text-nato"
        />
        <Stat
          label="Нелетальна нічия"
          value={hasData ? pct(summary.nonlethalDrawRate) : "—"}
          className="text-warn"
        />
        <Stat
          label="Летальна нічия"
          value={hasData ? pct(summary.lethalDrawRate) : "—"}
          className="text-ink"
        />
        <Stat
          label="РФ перемагає"
          value={hasData ? pct(summary.rfWinRate) : "—"}
          className="text-rf"
        />
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Stat
          label="Перевага НАТО"
          value={
            hasData
              ? `${summary.natoAdvantage >= 0 ? "+" : ""}${(summary.natoAdvantage * 100).toFixed(0)}%`
              : "—"
          }
          className="text-accent"
        />
        <Stat
          label="Виживання НАТО"
          value={hasData ? pct(summary.natoSurvivalRate) : "—"}
          className="text-nato"
        />
        <Stat
          label="Виживання РФ"
          value={hasData ? pct(summary.rfSurvivalRate) : "—"}
          className="text-rf"
        />
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <p className="font-mono text-xs text-faint">
          Середня кількість залпів:{" "}
          {hasData ? summary.avgSalvos.toFixed(1) : "—"}
        </p>
        <p className="font-mono text-xs text-faint">
          Перше виявлення — НАТО {hasData ? pct(natoDetect) : "—"} · РФ{" "}
          {hasData ? pct(rfDetect) : "—"}
        </p>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className="rounded-[var(--radius-md)] border border-line/70 bg-surface-raised px-3 py-3">
      <p className="font-display text-xs font-semibold uppercase tracking-wider text-muted">
        {label}
      </p>
      <p
        className={cn(
          "mt-1 font-display text-2xl font-bold tabular-nums tracking-tight sm:text-3xl",
          className,
        )}
      >
        {value}
      </p>
    </div>
  );
}
