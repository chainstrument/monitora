#!/usr/bin/env bash
set -euo pipefail

interval="${CPU_SAMPLE_INTERVAL:-1}"

read_stat() {
    awk '/^cpu / {
        idle = $5 + $6
        total = 0
        for (i = 2; i <= NF; i++) total += $i
        print idle, total
    }' /proc/stat
}

read -r idle1 total1 <<< "$(read_stat)"
sleep "$interval"
read -r idle2 total2 <<< "$(read_stat)"

idle_delta=$((idle2 - idle1))
total_delta=$((total2 - total1))

if [ "$total_delta" -le 0 ]; then
    usage="0.0"
else
    usage=$(awk -v idle="$idle_delta" -v total="$total_delta" 'BEGIN { printf "%.1f", (1 - idle / total) * 100 }')
fi

printf '{"cpu_percent": %s}\n' "$usage"
