#!/usr/bin/env bash
set -euo pipefail

read_meminfo() {
    awk '
        /^MemTotal:/     { total = $2 }
        /^MemAvailable:/ { avail = $2 }
        END {
            used = total - avail
            percent = (total > 0) ? (used / total) * 100 : 0
            printf "%d %d %.1f\n", total / 1024, used / 1024, percent
        }
    ' /proc/meminfo
}

read -r total_mb used_mb percent <<< "$(read_meminfo)"

printf '{"mem_total_mb": %s, "mem_used_mb": %s, "mem_percent": %s}\n' "$total_mb" "$used_mb" "$percent"
