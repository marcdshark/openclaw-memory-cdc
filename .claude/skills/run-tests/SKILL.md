---
name: run-tests
description: >
  Run the Vitest test suite and report results. Optionally filter to a specific
  module. Use after writing or modifying code to verify correctness.
user-invocable: true
argument-hint: "[module_name]"
allowed-tools: "Bash"
---

# Run Tests

Run the test suite and report results.

## Steps

1. **Determine scope**: If `$ARGUMENTS` is provided, run tests for that module only.
   Otherwise, run the full suite.

2. **Run tests**:
   - Full suite: `pnpm vitest run`
   - Specific module: `pnpm vitest run tests/$ARGUMENTS/`
   - With coverage: `pnpm vitest run --coverage`

3. **Report results**:
   - Number of tests passed / failed / todo
   - List any failing tests with their error messages
   - If coverage was run, report overall coverage % and files below 80%

4. **If tests fail**: Read the failing test and the source code it tests.
   Diagnose the failure and suggest or apply a fix.
