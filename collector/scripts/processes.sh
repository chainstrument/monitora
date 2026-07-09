#!/usr/bin/env bash
set -euo pipefail

limit="${PROCESS_LIMIT:-10}"

json_escape() {
    local s=$1
    s=${s//\\/\\\\}
    s=${s//\"/\\\"}
    printf '%s' "$s"
}

entries=()
while read -r pid user cpu mem comm; do
    comm_escaped=$(json_escape "$comm")
    entries+=("{\"pid\": $pid, \"user\": \"$user\", \"cpu_percent\": $cpu, \"mem_percent\": $mem, \"command\": \"$comm_escaped\"}")
done < <(ps -eo pid=,user=,pcpu=,pmem=,comm= --sort=-pcpu | head -n "$limit")

(IFS=,; printf '[%s]\n' "${entries[*]}")
