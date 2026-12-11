import type { MonteCarloSummary } from "@/lib/wargame/engine";
import { cn } from "@/lib/utils";

type Props = {
  summary: MonteCarloSummary;
};

export function RemainingHistogram({ summary }: Props) {
  const maxNato = Math.max(1, ...summary.natoRemainingHist);
  const maxRf = Math.max(1, ...summary.rfRemainingHist);
  const natoSlice = trimHist(summary.natoRemainingHist);
  const rfSlice = trimHist(summary.rfRemainingHist);

  return (
    <section className="rounded-[var(--radius-lg)] border border-line bg-surface p-4 sm:p-5">
      <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-ink">
        Платформи після бою
      </h3>
      <p className="mt-1 text-sm text-muted">
        Розподіл кількості боєздатних одиниць по всіх прогонах.
      </p>

      <div className="mt-5 grid gap-6 sm:grid-cols-2">
        <HistColumn
          title="НАТО"
          color="bg-nato"
          max={maxNato}
          bins={natoSlice}
          trials={summary.trials}
        />
        <HistColumn
          title="РФ"
          color="bg-rf"
          max={maxRf}
          bins={rfSlice}
          trials={summary.trials}
        />
      </div>
    </section>
  );
}

function trimHist(hist: number[]): { index: number; count: number }[] {
  let last = 0;
  for (let i = 0; i < hist.length; i++) {
    if ((hist[i] ?? 0) > 0) last = i;
  }
  const end = Math.max(last + 1, 6);
  return hist.slice(0, end).map((count, index) => ({ index, count }));
}

function HistColumn({
  title,
  color,
  max,
  bins,
  trials,
}: {
  title: string;
  color: string;
  max: number;
  bins: { index: number; count: number }[];
  trials: number;
}) {
  return (
    <div>
      <p className="mb-2 font-display text-sm font-semibold uppercase tracking-wider text-muted">
        {title}
      </p>
      <div className="flex h-36 items-stretch gap-1">
        {bins.map((bin) => {
          const pct = trials === 0 || max === 0 ? 0 : (bin.count / max) * 100;
          const barPx = bin.count > 0 ? Math.max(3, (pct / 100) * 120) : 0;
          return (
            <div
              key={bin.index}
              className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1"
              title={`${bin.index}: ${bin.count}`}
            >
              <div className="flex w-full flex-1 items-end">
                <div
                  className={cn("anim-bar w-full rounded-t-sm", color)}
                  style={{ height: `${barPx}px` }}
                />
              </div>
              <span className="font-mono text-[9px] leading-none text-faint">
                {bin.index}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
