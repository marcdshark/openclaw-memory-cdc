---
title: Publisher Module
summary: Memory diffing, CloudEvents formatting, and batched publishing to NATS.
read_when: Working on memory change detection, event formatting, batching logic, or publish triggers.
---

# Publisher Module

Detects memory file changes, formats them as CloudEvents, and publishes batched events to NATS.

## Files

- `src/publisher/differ.ts` — Memory file diffing
- `src/publisher/formatter.ts` — CloudEvents envelope builder
- `src/publisher/batcher.ts` — 30-second aggregation window

## Memory Differ (`differ.ts`)

Uses the `diff` npm package to compute structured text diffs between the
previous and current versions of memory files (MEMORY.md and daily logs).

Returns a `MemoryDiff` with:
- `additions`: new lines/facts added
- `deletions`: lines/facts removed
- `file`: which memory file changed

The plugin caches the last-seen content of each memory file to diff against.

## Event Formatter (`formatter.ts`)

Builds CloudEvents envelopes for memory diffs:

```json
{
  "specversion": "1.0",
  "type": "openclaw.memory.updated",
  "source": "agent/{agent_id}",
  "id": "{uuid}",
  "time": "{iso_timestamp}",
  "data": {
    "agent": "{agent_id}",
    "additions": ["fact1", "fact2"],
    "deletions": []
  }
}
```

Note from spec: CloudEvents may be overkill for a closed system. A simpler JSON
envelope could work and be easier to debug. Worth revisiting once we know if
external interop is actually needed.

## Event Batcher (`batcher.ts`)

30-second aggregation window on the publisher side. If the agent writes to
memory 5 times in rapid succession, they're merged into one event.

- Events are queued as they arrive
- A timer starts on the first event in a batch
- After 30 seconds, all queued events are merged and flushed
- `destroy()` clears the timer and discards pending events

This prevents log spam on the subscriber side.

## Publishing Triggers

Two hooks trigger the publisher:

### `session:compact:after` — Primary, High-Signal

When the context window fills, OpenClaw tells the agent to save important context.
After compaction completes, this hook fires. The agent just wrote its most distilled
learnings — this is the richest moment to capture.

```
Context fills → agent writes to memory → compaction completes
  → hook fires → plugin diffs memory → publishes to NATS
```

### `message:sent` — Secondary, Lightweight

Catches explicit "remember this" writes between compactions. The plugin checks
memory file mtimes — if nothing changed since last check, it's a no-op (99% of the time).

```
Agent responds → hook fires → plugin checks mtimes
  → no change: skip | changed: diff → publish
```
