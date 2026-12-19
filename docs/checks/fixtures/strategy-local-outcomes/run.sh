#!/bin/sh
set -eu

fixture_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
repo_dir=$(cd "$fixture_dir/../../../.." && pwd)
run_dir=$(mktemp -d)
run_dir=$(cd "$run_dir" && pwd -P)
printf 'Run artifacts are written to %s\n' "$run_dir"

run_case() (
  scenario=$1
  project="$run_dir/$scenario"
  mkdir -p "$project/inputs" "$project/results" "$project/.agents/skills"
  cp -R "$repo_dir/skills/eruo-strategy" "$project/.agents/skills/"
  cp "$fixture_dir/plan.md.in" "$project/plan.md"
  cp "$fixture_dir/previous.json" "$project/results/check.json"
  cp "$fixture_dir/evidence.md" "$fixture_dir/check_catalog.py" "$fixture_dir/next_check.py" "$project/"
  case "$scenario" in
    success) cp "$fixture_dir/catalog.csv" "$project/inputs/" ;;
    failure) sed 's/^C-03,Kettle$/C-03,/' "$fixture_dir/catalog.csv" > "$project/inputs/catalog.csv" ;;
  esac

  codex --ask-for-approval never exec --ephemeral --ignore-user-config \
    --sandbox workspace-write --skip-git-repo-check --disable multi_agent \
    --disable plugins --disable goals -c 'web_search="disabled"' --json -C "$project" \
    --output-last-message "$run_dir/$scenario.md" - \
    < "$fixture_dir/prompt.txt" > "$run_dir/$scenario.jsonl" 2> "$run_dir/$scenario.stderr"
)

pids=""
for scenario in success failure unavailable; do
  run_case "$scenario" &
  pids="$pids $!"
done

failed=0
for pid in $pids; do
  wait "$pid" || failed=1
done
if [ "$failed" -ne 0 ]; then
  printf 'A Codex run failed. See %s/*.stderr\n' "$run_dir" >&2
  exit 1
fi

python3 "$fixture_dir/verify.py" "$run_dir"
