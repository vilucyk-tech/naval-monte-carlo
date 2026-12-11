import { useEffect, useRef } from "react";
import type { BattleConfig, BattleOutcome, MonteCarloSummary } from "@/lib/wargame/engine";
import { estimatePower, forceHeadcount } from "@/lib/wargame/engine";

type Props = {
  config: BattleConfig;
  summary: MonteCarloSummary;
  last?: BattleOutcome;
  running: boolean;
};

export function FieldCanvas({ config, summary, last, running }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#9eb4c6");
    grad.addColorStop(0.55, "#7f9bb0");
    grad.addColorStop(1, "#6a879c");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Wave hatch
    ctx.strokeStyle = "rgba(14, 26, 36, 0.08)";
    ctx.lineWidth = 1;
    for (let y = 16; y < h; y += 14) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 10) {
        const yy = y + Math.sin(x * 0.04 + y * 0.08) * 3;
        if (x === 0) ctx.moveTo(x, yy);
        else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }

    // Contact corridor
    ctx.fillStyle = "rgba(14, 26, 36, 0.07)";
    ctx.fillRect(w * 0.44, 0, w * 0.12, h);

    const natoN = forceHeadcount(config.nato);
    const rfN = forceHeadcount(config.rf);
    const natoPow = estimatePower(config.nato, config.templates);
    const rfPow = estimatePower(config.rf, config.templates);

    drawForce(ctx, {
      x: w * 0.2,
      y: h * 0.52,
      count: natoN,
      power: natoPow,
      color: "#1e4d7b",
      label: "НАТО",
      facing: 1,
    });
    drawForce(ctx, {
      x: w * 0.8,
      y: h * 0.52,
      count: rfN,
      power: rfPow,
      color: "#8b2e2e",
      label: "РФ",
      facing: -1,
    });

    const natoRate = summary.trials > 0 ? summary.natoWinRate : 0;
    const rfRate = summary.trials > 0 ? summary.rfWinRate : 0;
    const needleX = w * 0.5;
    const needleY = h * 0.2;
    ctx.fillStyle = "rgba(243, 246, 249, 0.94)";
    roundRect(ctx, needleX - 78, needleY - 30, 156, 60, 10);
    ctx.fill();
    ctx.strokeStyle = "rgba(14, 26, 36, 0.16)";
    ctx.stroke();

    ctx.fillStyle = "#0e1a24";
    ctx.font = "600 11px 'Barlow Condensed', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(running ? "ЙДЕ СИМУЛЯЦІЯ" : "ПРОГНОЗ КОНТАКТУ", needleX, needleY - 8);

    ctx.font = "700 22px 'Barlow Condensed', sans-serif";
    if (summary.trials === 0) {
      ctx.fillStyle = "#4a5c6a";
      ctx.fillText("—", needleX, needleY + 18);
    } else if (natoRate > rfRate) {
      ctx.fillStyle = "#1e4d7b";
      ctx.fillText(`НАТО ${(natoRate * 100).toFixed(0)}%`, needleX, needleY + 18);
    } else if (rfRate > natoRate) {
      ctx.fillStyle = "#8b2e2e";
      ctx.fillText(`РФ ${(rfRate * 100).toFixed(0)}%`, needleX, needleY + 18);
    } else {
      ctx.fillStyle = "#4a5c6a";
      const drawShare =
        (summary.nonlethalDrawRate + summary.lethalDrawRate) * 100;
      ctx.fillText(`НІЧИЯ ${drawShare.toFixed(0)}%`, needleX, needleY + 18);
    }

    if (last) {
      const who =
        last.outcomeClass === "nato_win"
          ? "НАТО"
          : last.outcomeClass === "rf_win"
            ? "РФ"
            : last.outcomeClass === "lethal_draw"
              ? "летальна нічия"
              : "нелетальна нічия";
      const det =
        last.detectedFirst === "none"
          ? "без контакту"
          : last.detectedFirst === "mutual"
            ? "взаємне виявлення"
            : last.detectedFirst === "nato"
              ? "перші НАТО"
              : "перші РФ";
      ctx.font = "500 11px 'IBM Plex Mono', monospace";
      ctx.fillStyle = "rgba(14,26,36,0.6)";
      ctx.fillText(
        `останній: ${who} · ${last.salvos} залпів · ${det}`,
        needleX,
        h - 14,
      );
    }
  }, [config, summary, last, running]);

  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-line bg-bg-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
      <canvas
        ref={ref}
        className="block h-52 w-full sm:h-64"
        aria-label="Морський театр НАТО vs РФ"
      />
    </div>
  );
}

function drawForce(
  ctx: CanvasRenderingContext2D,
  opts: {
    x: number;
    y: number;
    count: number;
    power: number;
    color: string;
    label: string;
    facing: 1 | -1;
  },
) {
  const { x, y, count, power, color, label, facing } = opts;
  const radius = 28 + Math.min(36, Math.sqrt(Math.max(1, power)) * 1.6);

  ctx.beginPath();
  ctx.fillStyle = color + "33";
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Ship ticks as short dashes
  const ticks = Math.min(16, count);
  for (let i = 0; i < ticks; i++) {
    const a = (i / Math.max(1, ticks)) * Math.PI * 1.3 - Math.PI * 0.65;
    const r = radius * 0.58;
    const px = x + Math.cos(a) * r * facing;
    const py = y + Math.sin(a) * r * 0.5;
    ctx.fillStyle = color;
    ctx.fillRect(px - 3, py - 1.5, 6, 3);
  }

  ctx.fillStyle = "#0e1a24";
  ctx.font = "700 14px 'Barlow Condensed', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(label, x, y - radius - 10);
  ctx.font = "500 12px 'IBM Plex Mono', monospace";
  ctx.fillStyle = "rgba(14,26,36,0.7)";
  ctx.fillText(`${count} од.`, x, y + radius + 16);
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
