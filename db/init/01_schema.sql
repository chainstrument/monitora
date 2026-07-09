CREATE TABLE metrics (
    id              SERIAL PRIMARY KEY,
    collected_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    cpu_percent     NUMERIC(5, 1) NOT NULL,
    mem_total_mb    INTEGER NOT NULL,
    mem_used_mb     INTEGER NOT NULL,
    mem_percent     NUMERIC(5, 1) NOT NULL,
    disk_total_mb   INTEGER NOT NULL,
    disk_used_mb    INTEGER NOT NULL,
    disk_percent    NUMERIC(5, 1) NOT NULL
);

CREATE INDEX idx_metrics_collected_at ON metrics (collected_at);

CREATE TABLE processes (
    id              SERIAL PRIMARY KEY,
    metric_id       INTEGER NOT NULL REFERENCES metrics (id) ON DELETE CASCADE,
    pid             INTEGER NOT NULL,
    username        TEXT NOT NULL,
    cpu_percent     NUMERIC(5, 1) NOT NULL,
    mem_percent     NUMERIC(5, 1) NOT NULL,
    command         TEXT NOT NULL
);

CREATE INDEX idx_processes_metric_id ON processes (metric_id);

CREATE TABLE thresholds (
    metric_name     TEXT PRIMARY KEY,
    warning_value   NUMERIC(5, 1) NOT NULL,
    critical_value  NUMERIC(5, 1) NOT NULL
);

INSERT INTO thresholds (metric_name, warning_value, critical_value) VALUES
    ('cpu_percent', 80.0, 95.0),
    ('mem_percent', 80.0, 95.0),
    ('disk_percent', 85.0, 95.0);
