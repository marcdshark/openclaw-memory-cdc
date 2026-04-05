---
title: NATS Topology
summary: How NATS runs locally (embedded) and remotely (leaf nodes) with zero code changes.
read_when: Configuring multi-machine setups, understanding hub/leaf architecture, or debugging connectivity.
---

# NATS Topology

NATS is the only infrastructure dependency. It provides pub/sub, persistence,
and federation in one binary — no Redis, no SQLite, no MQTT.

## Local (All Agents on One Machine)

```
┌──────────────────────────────────────────────────────────┐
│                    OpenClaw Gateway                       │
│                                                          │
│   ┌─────────┐      ┌─────────┐      ┌─────────┐        │
│   │ Agent A  │      │ Agent B  │      │ Agent C  │       │
│   │ (Coder)  │      │ (QA)     │      │ (PM)     │       │
│   └────┬─────┘      └────┬─────┘      └────┬─────┘      │
│        │                 │                  │             │
│   ┌────▼─────────────────▼──────────────────▼────┐       │
│   │              CDC Plugin                       │       │
│   │   Hooks    Tools    NATS Client               │       │
│   └───────────────────────────────────────┬───────┘       │
│                                           │               │
│   ┌───────────────────────────────────────▼──────┐       │
│   │           Embedded NATS Server                │       │
│   │   Core PubSub ◄──────► JetStream             │       │
│   │                         Stream: SWARM_MEMORY  │       │
│   │                         Subjects: swarm.mem.> │       │
│   └───────────────────────────────────────────────┘       │
└──────────────────────────────────────────────────────────┘
```

On `gateway:startup`, the plugin checks for a NATS binary at
`~/.openclaw/plugins/memory-cdc/bin/nats-server`. If missing, it downloads
the correct platform binary. Then it spawns NATS on `localhost:4222`.

## Remote (Agents Across Machines)

```
    Machine A (laptop)                    Machine B (VPS)
┌──────────────────────┐           ┌──────────────────────┐
│  Gateway             │           │  Gateway             │
│  ┌──────┐ ┌──────┐  │           │  ┌──────┐ ┌──────┐  │
│  │Coder │ │ QA   │  │           │  │Email │ │ Cal  │  │
│  └──┬───┘ └──┬───┘  │           │  └──┬───┘ └──┬───┘  │
│     │        │       │           │     │        │       │
│  ┌──▼────────▼────┐  │           │  ┌──▼────────▼────┐  │
│  │  CDC Plugin    │  │           │  │  CDC Plugin    │  │
│  │  NATS Server   │◄─┼─── TLS ──┼─►│  NATS Leaf     │  │
│  │  (Hub)         │  │           │  │  Node          │  │
│  └────────────────┘  │           │  └────────────────┘  │
└──────────────────────┘           └──────────────────────┘
```

Same subjects, same code, same plugin. The only difference is config:

- **Hub**: `{ "mode": "hub", "port": 4222 }`
- **Leaf**: `{ "mode": "leaf", "hub": "nats://machine-a.tailscale:4222" }`

NATS transparently routes events across the leaf node connection.
Agents don't know or care whether the network is local or distributed.

## Subject Scheme

```
swarm.memory.{agent_id}
```

An agent **is** its own topic. The Coder publishes to `swarm.memory.coder`.
No semantic categorization, no topic classification. The receiving LLM
decides what's relevant.

NATS wildcard subscriptions:

| Pattern | Meaning |
|---------|---------|
| `swarm.memory.coder` | Everything the Coder learns |
| `swarm.memory.*` | Everything from all agents |
