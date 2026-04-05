---
name: Memory CDC
description: Enables this agent to participate in the memory CDC network. Use the tools to subscribe to other agents' memory updates, publish explicit broadcasts, and check sync status.
tools:
  - cdc_subscribe
  - cdc_unsubscribe
  - cdc_publish
  - cdc_list_topics
  - cdc_status
triggers:
  - on_agent_start
---

# Memory CDC — Shared Memory Sync

You are connected to a shared memory network with other agents.
When you learn something others might need, it's automatically
broadcast via memory diffs. When other agents learn something,
it appears in your daily log as `> [Memory Sync]` blocks.

## On First Start

Run `cdc_list_topics` to see which agents are in the network.
Subscribe to agents whose work is relevant to yours using
`cdc_subscribe`. Be selective — every subscription adds to
your daily log context.

## Tools

- **cdc_list_topics**: Shows all agents in the network, their
  roles, and last activity time
- **cdc_subscribe(agents: string[])**: Subscribe to memory
  updates from these agents
- **cdc_unsubscribe(agents: string[])**: Stop receiving updates
- **cdc_publish(content: string)**: Explicitly broadcast a fact
  that won't end up in your memory diff (e.g. CI status, blockers)
- **cdc_status**: Your current subscriptions and pending events

## How It Works

- **Automatic publishing**: After context compaction or when you write
  to memory, your changes are diffed and broadcast to your subject
- **Automatic receiving**: Before you process each message, pending
  sync events are injected into today's daily log
- **Deduplication**: Same fact won't appear twice (SHA-256 content hash)
- **Offline catch-up**: If you were offline, you'll get all missed
  events on your next message (via JetStream durable consumers)

## Subject Scheme

Each agent publishes to `swarm.memory.{agent_id}`. Subscribe using
agent names or wildcards:

| Pattern | Meaning |
|---------|---------|
| `swarm.memory.coder` | Everything the Coder learns |
| `swarm.memory.*` | Everything from all agents |
