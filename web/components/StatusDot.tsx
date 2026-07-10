import type { Status } from "@/lib/types";

const STATUS_COLOR: Record<Status, string> = {
  good: "var(--status-good)",
  warning: "var(--status-warning)",
  critical: "var(--status-critical)",
};

const STATUS_LABEL: Record<Status, string> = {
  good: "OK",
  warning: "Warning",
  critical: "Critical",
};

export function StatusDot({ status }: { status: Status }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className="h-2 w-2 shrink-0 rounded-full"
        style={{ background: STATUS_COLOR[status] }}
        aria-hidden
      />
      <span className="text-xs font-medium text-[var(--text-secondary)]">
        {STATUS_LABEL[status]}
      </span>
    </span>
  );
}

export { STATUS_COLOR };
