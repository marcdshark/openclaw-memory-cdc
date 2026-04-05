---
title: CDC Tools
summary: Five agent-facing tools for managing subscriptions, publishing, and inspecting sync status.
read_when: Working on any of the 5 CDC tools, agent self-configuration, or the MEMORY_CDC skill.
---

# CDC Tools

Five tools registered via `api.registerTool()` that agents use to interact
with the memory CDC network.

## Files

- `src/tools/cdc_subscribe.ts`
- `src/tools/cdc_unsubscribe.ts`
- `src/tools/cdc_publish.ts`
- `src/tools/cdc_list_topics.ts`
- `src/tools/cdc_status.ts`
- `src/tools/index.ts` — registers all tools with the plugin API

## `cdc_list_topics`

Shows all agents in the network with their roles and last activity time.

**Input**: none

**Output**: Table of agents:
```
┌─────────┬──────────────────┬────────────┐
│ Agent   │ Role             │ Last Event │
├─────────┼──────────────────┼────────────┤
│ coder   │ Coding Agent     │ 2 min ago  │
│ pm      │ Project Manager  │ 1 hr ago   │
│ email   │ Email Assistant  │ 3 hrs ago  │
└─────────┴──────────────────┴────────────┘
```

Used during first-boot self-configuration so the agent can decide which
other agents to subscribe to.

## `cdc_subscribe`

Subscribe to memory updates from specified agents.

**Input**: `{ agents: string[] }` — list of agent IDs

**Behavior**:
- Creates durable JetStream consumers with filter subjects for each agent
- Deliver policy: New (only events from subscription time forward)
- Persists subscriptions to `.cdc_subscriptions.json`
- Rejects duplicates silently

## `cdc_unsubscribe`

Stop receiving updates from specified agents.

**Input**: `{ agents: string[] }` — list of agent IDs

**Behavior**:
- Removes durable JetStream consumers
- Updates `.cdc_subscriptions.json`

## `cdc_publish`

Explicitly broadcast a fact that won't end up in the agent's memory diff.

**Input**: `{ content: string }` — the message to broadcast

**Behavior**:
- Publishes immediately to `swarm.memory.{agent_id}` (no batch wait)
- Useful for ephemeral information like CI status, blockers, decisions

## `cdc_status`

Report current sync state for this agent.

**Input**: none

**Output**:
```
Subscriptions: coder, pm
Pending events: 3
Last sync: 2 min ago
NATS server: healthy
```
