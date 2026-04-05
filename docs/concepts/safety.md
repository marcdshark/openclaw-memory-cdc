---
title: Safety and Edge Cases
summary: Deduplication, batching, injection caps, file locking, and other safety mechanisms.
read_when: Working on reliability, debugging duplicate events, or understanding rate limiting.
---

# Safety and Edge Cases

## Deduplication

SHA-256 hash of each event's content, stored in a flat file per agent
(`.cdc_seen_hashes`). If the same fact arrives twice, it's dropped.

Implementation: `src/subscriber/dedup.ts`

## Batching

30-second aggregation window on the publisher side. If the agent writes to
memory 5 times in rapid succession, they're merged into one event.
Prevents log spam on the subscriber side.

Implementation: `src/publisher/batcher.ts`

## Injection Cap

Max 10 sync blocks injected per `message:received` trigger. If 50 events
are pending, the 10 most recent are injected; the rest stay in JetStream
for next turn. Prevents context window bloat.

Implementation: `src/subscriber/drain.ts`

## File Locking

`fs.promises.appendFile` behind an async write queue (simple mutex) to
avoid blocking the Node event loop. No `appendFileSync` — the plugin runs
in-process with the gateway and blocking I/O would stall everything under
contention.

Implementation: `src/subscriber/injector.ts`

## Yesterday's Log

OpenClaw loads yesterday's daily notes too. If events are injected at
11:59 PM and the agent doesn't get a message until the next morning,
those sync blocks are still in context via yesterday's daily log.

## Semantic Search

Injected sync blocks are searchable via `memory_search`. Even if they
scroll out of the daily log view, the agent can find them.

## Subscription Staleness

`.cdc_subscriptions.json` stores a `last_updated` timestamp. If older than
7 days or if `IDENTITY.md` has changed, the `agent:bootstrap` hook triggers
re-evaluation — the agent re-runs `cdc_list_topics` and updates subscriptions.

## In-Process Trust Boundary

The plugin runs in-process with the OpenClaw Gateway without sandboxing.
A plugin bug can crash the gateway. This means:
- All I/O must be non-blocking (async)
- Error handling must be defensive (don't let a NATS failure crash the gateway)
- Resource cleanup must be thorough (drain connections, clear timers)
