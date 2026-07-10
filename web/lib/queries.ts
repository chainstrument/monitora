import { pool } from "./db";
import type { Metric, ProcessRow, Threshold } from "./types";

type MetricRow = {
  id: number;
  collected_at: string;
  cpu_percent: string;
  mem_total_mb: number;
  mem_used_mb: number;
  mem_percent: string;
  disk_total_mb: number;
  disk_used_mb: number;
  disk_percent: string;
};

type ProcessDbRow = {
  id: number;
  metric_id: number;
  pid: number;
  username: string;
  cpu_percent: string;
  mem_percent: string;
  command: string;
};

type ThresholdRow = {
  metric_name: string;
  warning_value: string;
  critical_value: string;
};

function toMetric(row: MetricRow): Metric {
  return {
    id: row.id,
    collectedAt: row.collected_at,
    cpuPercent: Number(row.cpu_percent),
    memTotalMb: Number(row.mem_total_mb),
    memUsedMb: Number(row.mem_used_mb),
    memPercent: Number(row.mem_percent),
    diskTotalMb: Number(row.disk_total_mb),
    diskUsedMb: Number(row.disk_used_mb),
    diskPercent: Number(row.disk_percent),
  };
}

function toProcess(row: ProcessDbRow): ProcessRow {
  return {
    id: row.id,
    metricId: row.metric_id,
    pid: row.pid,
    username: row.username,
    cpuPercent: Number(row.cpu_percent),
    memPercent: Number(row.mem_percent),
    command: row.command,
  };
}

function toThreshold(row: ThresholdRow): Threshold {
  return {
    metricName: row.metric_name,
    warningValue: Number(row.warning_value),
    criticalValue: Number(row.critical_value),
  };
}

export async function getLatestMetric(): Promise<Metric | null> {
  const { rows } = await pool.query(
    "SELECT * FROM metrics ORDER BY collected_at DESC LIMIT 1"
  );
  return rows.length ? toMetric(rows[0]) : null;
}

export async function getMetricsHistory(limit = 30): Promise<Metric[]> {
  const { rows } = await pool.query(
    "SELECT * FROM metrics ORDER BY collected_at DESC LIMIT $1",
    [limit]
  );
  return rows.map(toMetric).reverse();
}

export async function getProcessesByMetricId(
  metricId: number
): Promise<ProcessRow[]> {
  const { rows } = await pool.query(
    "SELECT * FROM processes WHERE metric_id = $1 ORDER BY cpu_percent DESC",
    [metricId]
  );
  return rows.map(toProcess);
}

export async function getThresholds(): Promise<Threshold[]> {
  const { rows } = await pool.query(
    "SELECT * FROM thresholds ORDER BY metric_name"
  );
  return rows.map(toThreshold);
}
