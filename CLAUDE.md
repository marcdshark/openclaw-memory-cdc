# OpenClaw Memory CDC

An OpenClaw plugin that turns agent memory into NATS event streams via Change Data Capture.
When one agent learns something, every other subscribed agent finds out automatically.

## Build & Run

```bash
pnpm install
pnpm build             # tsc
pnpm test              # vitest run
pnpm test:coverage     # vitest with v8 coverage
pnpm lint              # eslint src/ tests/
pnpm format            # prettier
```

## Architecture

- **Plugin entry**: `src/index.ts` — `definePluginEntry` from `openclaw/plugin-sdk/plugin-entry`
- **Manifest**: `openclaw.plugin.json` — config schema, skill declarations
- **NATS**: `src/nats/` — embedded server, client wrapper, JetStream streams/consumers
- **Publisher**: `src/publisher/` — memory diffing, CloudEvents formatting, 30s batching
- **Subscriber**: `src/subscriber/` — JetStream drain, SHA-256 dedup, daily log injection
- **Tools**: `src/tools/` — 5 agent-facing tools registered via `api.registerTool()`
- **Plugin skill**: `skills/MEMORY_CDC/` — agent self-configuration skill

Full specs live in `docs/specs/` and cross-cutting concepts in `docs/concepts/`.
Use `/domain-knowledge` to browse the index.

## OpenClaw Plugin Conventions

- Import from specific subpaths: `openclaw/plugin-sdk/plugin-entry`, not the monolithic barrel
- Register capabilities in `register(api)`: hooks via `api.registerHook()`, tools via `api.registerTool()`, services via `api.registerService()`
- Access config via `api.pluginConfig`, logger via `api.logger`
- Plugin runs in-process — all I/O must be non-blocking (async)

## Code Style

- TypeScript strict mode, ESM (`"type": "module"`)
- 2-space indentation, double quotes, trailing commas
- `.js` extensions in imports (Node16 module resolution)

## Testing

- Framework: Vitest with `globals: true`
- Tests mirror `src/` under `tests/` (e.g., `src/nats/client.ts` → `tests/nats/client.test.ts`)
- Mock runtime: use `createMockRuntime()` from `tests/setup.ts`
- Run scoped: `pnpm vitest run tests/<module>/`

## Documentation

- `docs/specs/` — one file per `src/` module (source of truth for design)
- `docs/concepts/` — cross-cutting concepts
- Every doc has frontmatter: `title`, `summary`, `read_when`
- Use `/write-docs <name>` to create or update docs

## Git

- Branch naming: `feature/<name>`, `fix/<name>`, `docs/<name>`
- Commit messages: imperative verb ("Add publisher batching", not "Added")

## Skills

- `/domain-knowledge` — browse module specs and concept docs
- `/write-docs <module>` — create or update documentation
- `/run-tests [module]` — run test suite with reporting
