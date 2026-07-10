export type Metric = {
  id: number;
  collectedAt: string;
  cpuPercent: number;
  memTotalMb: number;
  memUsedMb: number;
  memPercent: number;
  diskTotalMb: number;
  diskUsedMb: number;
  diskPercent: number;
};

export type ProcessRow = {
  id: number;
  metricId: number;
  pid: number;
  username: string;
  cpuPercent: number;
  memPercent: number;
  command: string;
};

export type Threshold = {
  metricName: string;
  warningValue: number;
  criticalValue: number;
};

export type Status = "good" | "warning" | "critical";
