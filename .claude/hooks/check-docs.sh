#!/bin/bash
# Stop hook: remind about missing docs for modified modules.
# Exit 0 always — this is a soft reminder, not a gate.

cd "$CLAUDE_PROJECT_DIR" || exit 0

# Get changed files (staged + unstaged) under src/
CHANGED=$(git diff --name-only HEAD 2>/dev/null; git diff --name-only --cached 2>/dev/null)

if [ -z "$CHANGED" ]; then
  # Also check untracked files
  CHANGED=$(git ls-files --others --exclude-standard 2>/dev/null)
fi

# Extract unique module directories from changed src/ files
MODULES=$(echo "$CHANGED" | grep '^src/' | sed 's|^src/||' | cut -d/ -f1 | sort -u)

MISSING=""
for mod in $MODULES; do
  # Skip standalone files (not directories)
  if [ ! -d "src/$mod" ]; then
    continue
  fi
  if [ ! -f "docs/specs/$mod.md" ]; then
    MISSING="$MISSING $mod"
  fi
done

if [ -n "$MISSING" ]; then
  echo "REMINDER: The following modules were modified but have no spec docs:" >&2
  for mod in $MISSING; do
    echo "  - $mod (expected: docs/specs/$mod.md)" >&2
  done
  echo "" >&2
  echo "Run '/write-docs <module>' to create documentation." >&2
fi

exit 0
