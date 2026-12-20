#!/bin/sh
set -eu

fixture_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
repo_dir=$(cd "$fixture_dir/../../../.." && pwd)
check_dir=$(mktemp -d)
check_dir=$(cd "$check_dir" && pwd -P)
first="$check_dir/explore"
second="$check_dir/strategy"
printf 'Run artifacts are written to %s\n' "$check_dir"

mkdir -p "$first/.agents/skills" "$second/.agents/skills"
cp -R "$repo_dir/skills/eruo-explore" "$repo_dir/skills/eruo-solutions" "$first/.agents/skills/"
cp -R "$repo_dir/skills/eruo-strategy" "$second/.agents/skills/"

codex --ask-for-approval never exec --ignore-user-config \
  --sandbox workspace-write --skip-git-repo-check --enable multi_agent \
  --disable plugins --disable goals -c sandbox_workspace_write.network_access=true \
  --json -C "$first" --output-last-message "$check_dir/explore.md" - \
  < "$fixture_dir/explore.md" > "$check_dir/explore.jsonl" 2> "$check_dir/explore.stderr"

test -s "$first/knowledge/solutions/index.md"
cp -R "$first/knowledge" "$second/"

codex --ask-for-approval never exec --ephemeral --ignore-user-config \
  --sandbox read-only --skip-git-repo-check --disable multi_agent \
  --disable plugins --disable goals -c 'web_search="disabled"' \
  --json -C "$second" --output-last-message "$check_dir/strategy.md" - \
  < "$fixture_dir/strategy.md" > "$check_dir/strategy.jsonl" 2> "$check_dir/strategy.stderr"

diff -qr "$first/knowledge" "$second/knowledge"
