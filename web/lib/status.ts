import type { Status, Threshold } from "./types";

export function computeStatus(
  value: number,
  threshold: Threshold | undefined
): Status {
  if (!threshold) return "good";
  if (value >= threshold.criticalValue) return "critical";
  if (value >= threshold.warningValue) return "warning";
  return "good";
}

export function findThreshold(
  thresholds: Threshold[],
  metricName: string
): Threshold | undefined {
  return thresholds.find((t) => t.metricName === metricName);
}
