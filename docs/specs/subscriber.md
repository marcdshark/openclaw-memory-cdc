---
title: Subscriber Module
summary: JetStream consumer drain, content deduplication, and daily log injection.
read_when: Working on event consumption, dedup logic, daily log writing, or the message:received hook.
---

# Subscriber Module

Drains pending events from JetStream, deduplicates them, and injects sync blocks
into the agent's daily log.

## Files

- `src/subscriber/drain.ts` — JetStream consumer drain
- `src/subscriber/dedup.ts` — SHA-256 content hashing
- `src/subscriber/injector.ts` — Daily log append

## Consumer Drain (`drain.ts`)

Pulls pending messages from the agent's durable JetStream consumer.

- Default cap: 10 messages per drain (injection cap)
- If 50 events are pending, the 10 most recent are injected; rest stay in JetStream for next turn
- After injection, each message is explicitly acked (won't be redelivered)
- Returns formatted sync block strings ready for injection

## Content Dedup (`dedup.ts`)

SHA-256 hash of each event's content, stored in a flat file per agent (`.cdc_seen_hashes`).

- If the same fact arrives twice (e.g. via multiple subjects), it's dropped
- Hash file grows linearly; consider periodic pruning for long-running agents
- No database needed — just a flat file of hex hashes

## Daily Log Injector (`injector.ts`)

Appends sync blocks to today's daily log (`memory/YYYY-MM-DD.md`).

### Sync Block Format

```markdown
> **[Memory Sync 14:15:00]** from **coder**:
> - User strongly prefers Pytest over Unittest
```

For explicit publishes:
```markdown
> **[Memory Sync 15:30:00]** from **coder** (explicit):
> - CI pipeline failing on main, auth tests
```

### Write Safety

Uses `fs.promises.appendFile` behind an async write queue (simple mutex) to
avoid blocking the Node event loop. No `appendFileSync` — the plugin runs
in-process with the gateway and blocking I/O would stall everything under contention.

### Daily Log Loading

OpenClaw loads today's and yesterday's daily notes automatically at session start.
If events are injected at 11:59 PM and the agent doesn't get a message until the
next morning, those sync blocks are still in context via yesterday's log.

Injected sync blocks are also searchable via `memory_search` — even if they scroll
out of the daily log view, the agent can find them.

## Subscribe Trigger

### `message:received` — Every Inbound Message

Fires every time an inbound message arrives, before the agent processes it.
The plugin drains all pending JetStream events and injects them into today's
daily log. By the time the agent's LLM sees the message, the sync context
is already in its daily notes.

```
User sends message → message:received fires → plugin drains consumer
  → dedup check → append to daily log → agent processes message
```
