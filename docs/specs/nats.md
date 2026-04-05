---
title: NATS Module
summary: Embedded NATS server lifecycle, client connection wrapper, and JetStream stream/consumer management.
read_when: Working on NATS connectivity, server bootstrap, JetStream configuration, or consumer management.
---

# NATS Module

Handles all NATS infrastructure: embedded server, client connections, and JetStream persistence.

## Files

- `src/nats/server.ts` — Embedded NATS server lifecycle
- `src/nats/client.ts` — Connection wrapper
- `src/nats/streams.ts` — JetStream stream and consumer management

## Embedded NATS Server (`server.ts`)

On `gateway:startup`, the plugin checks for a NATS binary at
`~/.openclaw/plugins/memory-cdc/bin/nats-server`. If missing, it downloads
the correct platform binary from the official NATS GitHub releases and caches it there.
Then it spawns NATS on `localhost:4222`.

- First boot requires internet; subsequent boots are instant
- The server runs as a child process managed by the plugin
- Graceful shutdown drains connections before killing the process

### Health Check

The server exposes a health check that verifies the NATS process is responsive.
Used by `cdc_status` tool and internal startup sequencing.

## Client Wrapper (`client.ts`)

Thin wrapper around the `nats` npm package. Provides:

- Connection with automatic reconnection
- Drain and close for graceful shutdown
- Publish to arbitrary subjects

The client is shared across all plugin components (publisher, subscriber, tools).

## JetStream Management (`streams.ts`)

### Stream Configuration

Created once on plugin boot:

```
Stream: SWARM_MEMORY
Subjects: swarm.memory.>
Retention: Limits
Max age: 7 days
Max size: 50MB
Storage: File
Replicas: 1
```

### Consumer Configuration

Created per agent on first subscription:

```
Durable name: agent_{agentId}
Filter subject: swarm.memory.{subscribed_agent}
Deliver policy: New (only events from subscription time forward)
Ack policy: Explicit (ack after injection into daily log)
```

When an agent is offline for hours and comes back, JetStream delivers all
unacked events from subscribed subjects. No catch-up logic needed.

## NATS Topology

### Local (All Agents on One Machine)

All agents connect to the same embedded NATS server on `localhost:4222`.
The CDC plugin manages the server lifecycle.

### Remote (Agents Across Machines)

Same subjects, same code, same plugin. The only difference is config:

- **Hub machine**: `{ "mode": "hub", "port": 4222 }` — runs embedded NATS server
- **Leaf machine**: `{ "mode": "leaf", "hub": "nats://hub.tailscale:4222" }` — connects via NATS leaf node

NATS transparently routes events across the leaf node connection.
Agents don't know or care whether the network is local or distributed.
