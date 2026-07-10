import type { Status } from "@/lib/types";
import { STATUS_COLOR } from "./StatusDot";

export function Meter({ value, status }: { value: number; status: Status }) {
  const width = Math.max(0, Math.min(100, value));
  return (
    <div
      className="h-2 w-full overflow-hidden rounded-full bg-[var(--gridline)]"
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full transition-[width]"
        style={{ width: `${width}%`, background: STATUS_COLOR[status] }}
      />
    </div>
  );
}
