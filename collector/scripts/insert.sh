#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

payload="$("$script_dir/collect.sh")"

collected_at=$(jq -r '.timestamp' <<< "$payload")
cpu_percent=$(jq -r '.cpu.cpu_percent' <<< "$payload")
mem_total_mb=$(jq -r '.memory.mem_total_mb' <<< "$payload")
mem_used_mb=$(jq -r '.memory.mem_used_mb' <<< "$payload")
mem_percent=$(jq -r '.memory.mem_percent' <<< "$payload")
disk_total_mb=$(jq -r '.disk.disk_total_mb' <<< "$payload")
disk_used_mb=$(jq -r '.disk.disk_used_mb' <<< "$payload")
disk_percent=$(jq -r '.disk.disk_percent' <<< "$payload")

metric_id=$(psql -X -A -t -v ON_ERROR_STOP=1 -c "
    WITH ins AS (
        INSERT INTO metrics (collected_at, cpu_percent, mem_total_mb, mem_used_mb, mem_percent, disk_total_mb, disk_used_mb, disk_percent)
        VALUES ('$collected_at', $cpu_percent, $mem_total_mb, $mem_used_mb, $mem_percent, $disk_total_mb, $disk_used_mb, $disk_percent)
        RETURNING id
    )
    SELECT id FROM ins;
" | tr -d '[:space:]')

values=()
while read -r proc; do
    pid=$(jq -r '.pid' <<< "$proc")
    proc_user=$(jq -r '.user' <<< "$proc" | sed "s/'/''/g")
    cpu=$(jq -r '.cpu_percent' <<< "$proc")
    mem=$(jq -r '.mem_percent' <<< "$proc")
    command=$(jq -r '.command' <<< "$proc" | sed "s/'/''/g")
    values+=("($metric_id, $pid, '$proc_user', $cpu, $mem, '$command')")
done < <(jq -c '.processes[]' <<< "$payload")

if [ "${#values[@]}" -gt 0 ]; then
    values_sql=$(IFS=,; echo "${values[*]}")
    psql -X -v ON_ERROR_STOP=1 -c "
        INSERT INTO processes (metric_id, pid, username, cpu_percent, mem_percent, command)
        VALUES $values_sql;
    " >/dev/null
fi

echo "Inserted metric id=$metric_id at $collected_at (${#values[@]} processes)"
