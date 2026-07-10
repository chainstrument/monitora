import type { Status } from "@/lib/types";
import { STATUS_COLOR } from "./StatusDot";
import { formatPercent, formatTimestamp } from "@/lib/format";

type Point = { value: number; collectedAt: string };

const WIDTH = 200;
const HEIGHT = 36;
const PAD = 4;

export function Sparkline({
  points,
  status,
}: {
  points: Point[];
  status: Status;
}) {
  if (points.length < 2) {
    return (
      <div
        className="text-xs text-[var(--text-muted)]"
        style={{ height: HEIGHT }}
      >
        Not enough history yet
      </div>
    );
  }

  const values = points.map((p) => p.value);
  const min = Math.min(...values, 0);
  const max = Math.max(...values, 100);
  const span = max - min || 1;

  const coords = points.map((p, i) => {
    const x = PAD + (i / (points.length - 1)) * (WIDTH - PAD * 2);
    const y = HEIGHT - PAD - ((p.value - min) / span) * (HEIGHT - PAD * 2);
    return { x, y, ...p };
  });

  const path = coords
    .map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`)
    .join(" ");

  const last = coords[coords.length - 1];

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className="w-full"
      style={{ height: HEIGHT }}
      role="img"
      aria-label={`Trend: latest ${formatPercent(last.value)}`}
    >
      <path
        d={path}
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {coords.map((c, i) => (
        <circle
          key={i}
          cx={c.x}
          cy={c.y}
          r={6}
          fill="transparent"
          className="cursor-default"
        >
          <title>{`${formatTimestamp(c.collectedAt)} — ${formatPercent(c.value)}`}</title>
        </circle>
      ))}
      <circle
        cx={last.x}
        cy={last.y}
        r={4}
        fill={STATUS_COLOR[status]}
        stroke="var(--surface-1)"
        strokeWidth={2}
      />
    </svg>
  );
}
