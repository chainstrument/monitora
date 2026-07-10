import type { ProcessRow } from "@/lib/types";
import { formatPercent } from "@/lib/format";

export function ProcessesTable({ processes }: { processes: ProcessRow[] }) {
  if (processes.length === 0) {
    return (
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-1)] p-4 text-sm text-[var(--text-muted)]">
        No process data yet.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-1)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[var(--border-hairline)] text-left text-xs text-[var(--text-muted)]">
            <th className="px-4 py-2 font-medium">PID</th>
            <th className="px-4 py-2 font-medium">User</th>
            <th className="px-4 py-2 font-medium text-right">CPU</th>
            <th className="px-4 py-2 font-medium text-right">MEM</th>
            <th className="px-4 py-2 font-medium">Command</th>
          </tr>
        </thead>
        <tbody>
          {processes.map((p) => (
            <tr
              key={p.id}
              className="border-b border-[var(--border-hairline)] last:border-0"
            >
              <td className="px-4 py-2 tabular-nums text-[var(--text-secondary)]">
                {p.pid}
              </td>
              <td className="px-4 py-2 text-[var(--text-secondary)]">
                {p.username}
              </td>
              <td className="px-4 py-2 text-right tabular-nums text-[var(--text-primary)]">
                {formatPercent(p.cpuPercent)}
              </td>
              <td className="px-4 py-2 text-right tabular-nums text-[var(--text-primary)]">
                {formatPercent(p.memPercent)}
              </td>
              <td className="max-w-xs truncate px-4 py-2 font-mono text-xs text-[var(--text-secondary)]">
                {p.command}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
