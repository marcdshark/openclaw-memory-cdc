#!/bin/bash
# Stop hook: run tests and warn (non-blocking) if any fail.
# Exit 0 always — this is informational, not a gate.

cd "$CLAUDE_PROJECT_DIR" || exit 0

# Skip if no test files exist yet
if ! ls tests/**/*.test.ts &>/dev/null; then
  exit 0
fi

# Skip if node_modules not installed
if [ ! -d "node_modules" ]; then
  exit 0
fi

OUTPUT=$(pnpm vitest run --reporter=verbose 2>&1)
EXIT_CODE=$?

if [ $EXIT_CODE -ne 0 ]; then
  # Extract failing test names
  FAILURES=$(echo "$OUTPUT" | grep "FAIL" | head -10)
  echo "WARNING: Some tests are failing:" >&2
  echo "$FAILURES" >&2
  echo "" >&2
  echo "Run '/run-tests' for details." >&2
fi

exit 0
