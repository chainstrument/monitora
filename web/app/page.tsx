import {
  getLatestMetric,
  getMetricsHistory,
  getProcessesByMetricId,
  getThresholds,
} from "@/lib/queries";
import { computeStatus, findThreshold } from "@/lib/status";
import { formatMb, formatTimestamp } from "@/lib/format";
import { StatTile } from "@/components/StatTile";
import { ProcessesTable } from "@/components/ProcessesTable";
import { AutoRefresh } from "@/components/AutoRefresh";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [latest, thresholds] = await Promise.all([
    getLatestMetric(),
    getThresholds(),
  ]);

  if (!latest) {
    return (
      <main className="flex flex-1 items-center justify-center p-8">
        <div className="max-w-sm text-center">
          <h1 className="text-lg font-semibold text-[var(--text-primary)]">
            No metrics yet
          </h1>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Waiting for the collector to report its first sample.
          </p>
        </div>
        <AutoRefresh />
      </main>
    );
  }

  const [history, processes] = await Promise.all([
    getMetricsHistory(30),
    getProcessesByMetricId(latest.id),
  ]);

  const cpuThreshold = findThreshold(thresholds, "cpu_percent");
  const memThreshold = findThreshold(thresholds, "mem_percent");
  const diskThreshold = findThreshold(thresholds, "disk_percent");

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 p-6 sm:p-8">
      <AutoRefresh />

      <div className="flex items-baseline justify-between">
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">
          Monitora
        </h1>
        <span className="text-xs text-[var(--text-muted)]">
          Last collected {formatTimestamp(latest.collectedAt)}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatTile
          label="CPU"
          value={latest.cpuPercent}
          status={computeStatus(latest.cpuPercent, cpuThreshold)}
          history={history.map((h) => ({
            value: h.cpuPercent,
            collectedAt: h.collectedAt,
          }))}
        />
        <StatTile
          label="Memory"
          value={latest.memPercent}
          status={computeStatus(latest.memPercent, memThreshold)}
          subtext={`${formatMb(latest.memUsedMb)} / ${formatMb(latest.memTotalMb)}`}
          history={history.map((h) => ({
            value: h.memPercent,
            collectedAt: h.collectedAt,
          }))}
        />
        <StatTile
          label="Disk"
          value={latest.diskPercent}
          status={computeStatus(latest.diskPercent, diskThreshold)}
          subtext={`${formatMb(latest.diskUsedMb)} / ${formatMb(latest.diskTotalMb)}`}
          history={history.map((h) => ({
            value: h.diskPercent,
            collectedAt: h.collectedAt,
          }))}
        />
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="text-sm font-medium text-[var(--text-secondary)]">
          Top processes
        </h2>
        <ProcessesTable processes={processes} />
      </div>
    </main>
  );
}
