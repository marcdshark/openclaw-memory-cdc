---
title: Plugin Configuration
summary: Config schema for topology mode, NATS port, and hub URL.
read_when: Working on plugin initialization, NATS topology, or the manifest.
---

# Plugin Configuration

Defined in `openclaw.plugin.json` and mirrored in `src/config.ts`.

## Schema

```typescript
interface MemoryCdcConfig {
  mode: "hub" | "leaf";  // default: "hub"
  port: number;          // default: 4222
  hub?: string;          // required when mode is "leaf"
}
```

## Modes

### Hub Mode (default)

Runs an embedded NATS server on the configured port. This is the default
for single-machine setups where all agents run on the same gateway.

```json
{ "mode": "hub", "port": 4222 }
```

### Leaf Mode

Connects to an existing hub via NATS leaf node protocol. Used when agents
are distributed across multiple machines.

```json
{ "mode": "leaf", "hub": "nats://hub.tailscale:4222" }
```

The `hub` field is required when `mode` is `"leaf"` and ignored in hub mode.

## Config Access

Available at runtime via `api.pluginConfig` in the registration callback,
which returns the validated config matching the manifest's `configSchema`.

## Installation

```bash
openclaw plugins install clawhub:openclaw-memory-cdc
openclaw config set plugins.entries.openclaw-memory-cdc.enabled true
openclaw gateway restart
```

Optional remote config is set via the gateway's plugin configuration.
