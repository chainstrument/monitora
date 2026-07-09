#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

timestamp="$(date -u +%Y-%m-%dT%H:%M:%SZ)"
cpu_json="$("$script_dir/cpu.sh")"
memory_json="$("$script_dir/memory.sh")"
disk_json="$("$script_dir/disk.sh")"
processes_json="$("$script_dir/processes.sh")"

printf '{"timestamp": "%s", "cpu": %s, "memory": %s, "disk": %s, "processes": %s}\n' \
    "$timestamp" "$cpu_json" "$memory_json" "$disk_json" "$processes_json"
