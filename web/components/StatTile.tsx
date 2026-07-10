import type { Status } from "@/lib/types";
import { StatusDot } from "./StatusDot";
import { Meter } from "./Meter";
import { Sparkline } from "./Sparkline";
import { formatPercent } from "@/lib/format";

type Point = { value: number; collectedAt: string };

export function StatTile({
  label,
  value,
  status,
  subtext,
  history,
}: {
  label: string;
  value: number;
  status: Status;
  subtext?: string;
  history: Point[];
}) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-1)] p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-[var(--text-secondary)]">
          {label}
        </span>
        <StatusDot status={status} />
      </div>

      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-semibold text-[var(--text-primary)]">
          {formatPercent(value)}
        </span>
        {subtext && (
          <span className="text-xs text-[var(--text-muted)]">{subtext}</span>
        )}
      </div>

      <Meter value={value} status={status} />
      <Sparkline points={history} status={status} />
    </div>
  );
}
