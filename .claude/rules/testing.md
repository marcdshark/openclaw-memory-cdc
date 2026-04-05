---
paths:
  - "tests/**"
  - "src/**"
---

# Testing Conventions

- **Framework**: Vitest with `globals: true` (describe, it, expect available without import)
- **Structure**: Tests mirror `src/` layout under `tests/` (e.g., `src/nats/client.ts` → `tests/nats/client.test.ts`)
- **Naming**: `*.test.ts` suffix, describe block matches class/function name
- **Mock runtime**: Use `createMockRuntime()` from `tests/setup.ts` for PluginRuntime mocks
- **Stub pattern**: Use `vi.fn()` for per-instance stubs, not prototype mutation
- **Coverage**: Target 80% for implemented modules (stubs are excluded)
- **Run**: `pnpm vitest run` (full) or `pnpm vitest run tests/<module>/` (scoped)

When creating a new source file, create its corresponding test file with
at least `it.todo` placeholders for the expected behaviors.
