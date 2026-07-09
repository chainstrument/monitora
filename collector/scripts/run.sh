#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
interval="${COLLECT_INTERVAL_SECONDS:-15}"
retention_every="${RETENTION_CHECK_EVERY:-240}"

log() {
    echo "$(date -u +%Y-%m-%dT%H:%M:%SZ) $1"
}

log "Starting monitoring loop (interval=${interval}s, retention check every ${retention_every} runs)"

count=0
while true; do
    if output=$("$script_dir/insert.sh" 2>&1); then
        log "$output"
    else
        log "ERROR: $output" >&2
    fi

    count=$((count + 1))
    if (( count % retention_every == 0 )); then
        if output=$("$script_dir/retention.sh" 2>&1); then
            log "$output"
        else
            log "ERROR: $output" >&2
        fi
    fi

    sleep "$interval"
done
