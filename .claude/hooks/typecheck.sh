#!/usr/bin/env bash
# Stop hook: type checks the site when src/ has uncommitted changes.
# Exit 2 hands the errors back to Claude; exit 0 lets it finish.

input=$(cat)

# Already continuing because of this hook: let Claude stop rather than loop.
if grep -q '"stop_hook_active"[[:space:]]*:[[:space:]]*true' <<<"$input"; then exit 0; fi

cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
[ -x node_modules/.bin/tsc ] || exit 0
[ -n "$(git status --porcelain -- src 2>/dev/null)" ] || exit 0

if ! errors=$(node_modules/.bin/tsc --noEmit --pretty false 2>&1); then
  echo "Type check failed. Fix these before finishing:" >&2
  head -n 30 <<<"$errors" >&2
  exit 2
fi
