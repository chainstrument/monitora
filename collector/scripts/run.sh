#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
interval="${COLLECT_INTERVAL_SECONDS:-15}"

log() {
    echo "$(date -u +%Y-%m-%dT%H:%M:%SZ) $1"
}

log "Starting monitoring loop (interval=${interval}s)"

while true; do
    if output=$("$script_dir/insert.sh" 2>&1); then
        log "$output"
    else
        log "ERROR: $output" >&2
    fi

    sleep "$interval"
done
