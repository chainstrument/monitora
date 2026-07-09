#!/usr/bin/env bash
set -euo pipefail

retention_days="${RETENTION_DAYS:-7}"

deleted=$(psql -X -A -t -v ON_ERROR_STOP=1 -c "
    WITH removed AS (
        DELETE FROM metrics
        WHERE collected_at < now() - interval '${retention_days} days'
        RETURNING id
    )
    SELECT count(*) FROM removed;
" | tr -d '[:space:]')

echo "Retention: removed $deleted metrics older than ${retention_days}d (processes cascade)"
