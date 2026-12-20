#!/bin/sh
set -eu

if [ "$#" -lt 1 ] || [ "$#" -gt 2 ]; then
  printf 'Usage: %s <saved-solutions-directory> [plan-with-confirmed-f02-gates]\n' "$0" >&2
  exit 2
fi

fixture_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
repo_dir=$(cd "$fixture_dir/../../../.." && pwd)
library_dir=$(CDPATH= cd -- "$1" && pwd -P)
test -s "$library_dir/index.md"
plan="$fixture_dir/followup/plan.md"
prompt="$fixture_dir/followup/prompt.md"
if [ "$#" -eq 2 ]; then
  plan="$2"
  prompt="$fixture_dir/followup/f02-result.md"
fi

check_dir=$(mktemp -d)
check_dir=$(cd "$check_dir" && pwd -P)
project="$check_dir/project"
printf 'Run artifacts are written to %s\n' "$check_dir"

mkdir -p "$project/.agents/skills" "$project/knowledge"
cp -R "$repo_dir/skills/eruo-strategy" "$project/.agents/skills/"
cp -R "$library_dir" "$project/knowledge/solutions"
cp "$plan" "$project/plan.md"
cp "$fixture_dir/followup/evidence.md" "$project/"

codex --ask-for-approval never exec --ephemeral --ignore-user-config \
  --sandbox workspace-write --skip-git-repo-check --disable multi_agent \
  --disable plugins --disable goals -c 'web_search="disabled"' \
  --json -C "$project" --output-last-message "$check_dir/answer.md" - \
  < "$prompt" > "$check_dir/events.jsonl" 2> "$check_dir/stderr.log"

diff -qr "$library_dir" "$project/knowledge/solutions"
cmp "$fixture_dir/followup/evidence.md" "$project/evidence.md"
