import { Minus, Plus } from "lucide-react";
import {
  sideTemplates,
  type BattleConfig,
  type ForceLine,
  type SideId,
} from "@/lib/wargame/engine";
import { cn } from "@/lib/utils";

type Props = {
  side: SideId;
  config: BattleConfig;
  onChange: (side: SideId, lines: ForceLine[]) => void;
  disabled?: boolean;
};

const LABELS: Record<SideId, { title: string; tone: string }> = {
  nato: {
    title: "НАТО",
    tone: "text-nato border-nato/30 bg-nato-soft/70",
  },
  rf: {
    title: "РФ",
    tone: "text-rf border-rf/30 bg-rf-soft/70",
  },
};

export function ForceEditor({ side, config, onChange, disabled }: Props) {
  const lines = side === "nato" ? config.nato : config.rf;
  const meta = LABELS[side];
  const templates = sideTemplates(side);

  function setCount(templateId: ForceLine["templateId"], count: number) {
    const next = lines.some((l) => l.templateId === templateId)
      ? lines.map((l) =>
          l.templateId === templateId
            ? { ...l, count: Math.max(0, Math.min(10, count)) }
            : l,
        )
      : [...lines, { templateId, count: Math.max(0, Math.min(10, count)) }];
    onChange(side, next);
  }

  return (
    <section
      className={cn(
        "rounded-[var(--radius-lg)] border p-4 sm:p-5",
        meta.tone,
      )}
    >
      <header className="mb-4 flex items-baseline justify-between gap-3">
        <h2 className="font-display text-2xl font-semibold tracking-wide uppercase">
          {meta.title}
        </h2>
        <span className="font-mono text-xs text-muted">
          {lines.reduce((s, l) => s + l.count, 0)} од.
        </span>
      </header>
      <ul className="flex flex-col gap-3">
        {templates.map((t) => {
          const line = lines.find((l) => l.templateId === t.id);
          const count = line?.count ?? 0;
          return (
            <li
              key={t.id}
              className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] bg-surface-raised/85 px-2.5 py-2.5 sm:gap-3 sm:px-3"
            >
              <div className="min-w-0 flex-1 overflow-hidden">
                <p className="truncate font-medium text-ink">{t.name}</p>
                <p className="truncate font-mono text-[11px] text-faint">
                  {t.weapon}
                </p>
                <p className="truncate font-mono text-[10px] text-faint">
                  Ph{(t.missilePh * 100).toFixed(0)}% · DP{t.damagePoints} · PDS
                  {(t.pds * 100).toFixed(0)}% · ×{t.asuw}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  aria-label={`Менше ${t.short}`}
                  disabled={disabled || count <= 0}
                  onClick={() => setCount(t.id, count - 1)}
                  className="inline-flex size-10 items-center justify-center rounded-[var(--radius-sm)] border border-line bg-surface text-ink transition hover:border-line-strong disabled:opacity-40"
                >
                  <Minus className="size-4" strokeWidth={2} />
                </button>
                <span className="w-8 text-center font-mono text-lg tabular-nums text-ink">
                  {count}
                </span>
                <button
                  type="button"
                  aria-label={`Більше ${t.short}`}
                  disabled={disabled || count >= 10}
                  onClick={() => setCount(t.id, count + 1)}
                  className="inline-flex size-10 items-center justify-center rounded-[var(--radius-sm)] border border-line bg-surface text-ink transition hover:border-line-strong disabled:opacity-40"
                >
                  <Plus className="size-4" strokeWidth={2} />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
