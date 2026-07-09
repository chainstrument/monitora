#!/usr/bin/env bash
set -euo pipefail

path="${DISK_PATH:-/}"

read -r total_kb used_kb percent <<< "$(df -kP "$path" | awk 'NR==2 { gsub("%", "", $5); print $2, $3, $5 }')"

total_mb=$((total_kb / 1024))
used_mb=$((used_kb / 1024))

printf '{"disk_total_mb": %s, "disk_used_mb": %s, "disk_percent": %s}\n' "$total_mb" "$used_mb" "$percent"
