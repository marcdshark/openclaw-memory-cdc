---
title: CDC Data Flow
summary: Complete data flow for publishing and subscribing to memory changes between agents.
read_when: Understanding the end-to-end flow, debugging sync issues, or working on hooks.
---

# CDC Data Flow

Two publishing paths (automatic + explicit) and one subscribing path.

## Publishing Path 1: Automatic (hooks)

### Agent Learns Something

```
1. User tells Agent A: "Always use Pytest, never Unittest"

2. Agent A writes to MEMORY.md:
   + User strongly prefers Pytest over Unittest

3. Agent A responds to user
   → message:sent hook fires
   → Plugin checks MEMORY.md mtime: changed!
   → Plugin diffs against cached version
   → Extracts additions: ["User strongly prefers Pytest over Unittest"]

4. Plugin builds CloudEvent:
   {
     specversion: "1.0",
     type: "openclaw.memory.updated",
     source: "agent/coder",
     id: "a1b2c3d4",
     time: "2026-03-31T14:15:00Z",
     data: {
       agent: "coder",
       additions: ["User strongly prefers Pytest over Unittest"]
     }
   }

5. Batching window: event queued. 30 seconds later, flushed.
   → Published to swarm.memory.coder
   → JetStream persists to SWARM_MEMORY stream
```

### Compaction-Triggered Publish (High-Signal Path)

```
1. Agent A has a long coding session. Context fills up.
   → OpenClaw: "Save important context before compaction"
   → Agent A writes 5 distilled facts to MEMORY.md and daily log

2. session:compact:after hook fires
   → Plugin diffs memory files: 5 new facts detected
   → Batched into single CloudEvent with 5 additions
   → Published to swarm.memory.coder
```

Key insight: compaction is the highest-signal moment — the agent distills
its most important learnings right before this hook fires.

## Publishing Path 2: Explicit (tool)

```
1. Agent A runs a CI tool, sees: "Pipeline broken on main"
   → This isn't a memory write — it's a tool result
   → Agent A calls cdc_publish("CI pipeline failing on main, auth tests")

2. Plugin publishes to swarm.memory.coder immediately (no batch wait)
```

## Subscribing Path

### Agent Receives Sync Context

```
1. User sends Agent B a message: "Review the auth module tests"
   → message:received hook fires

2. Plugin drains JetStream consumer for agent_b:
   → 1 pending event from swarm.memory.coder
   → Dedup check: SHA-256 hash not seen → proceed

3. Plugin appends to Agent B's memory/2026-03-31.md:
   > **[Memory Sync 14:15:00]** from **coder**:
   > - User strongly prefers Pytest over Unittest

4. Plugin acks the message in JetStream

5. OpenClaw builds Agent B's context:
   → Loads MEMORY.md
   → Loads today's daily log (sync block is here)
   → Loads yesterday's daily log
   → Agent B sees the Pytest preference

6. Agent B reviews auth tests, suggests rewriting as Pytest.
   It never had to be told directly.
```

## OpenClaw Memory Model

Understanding what we're working with:

| Component | What It Is | When Loaded |
|-----------|-----------|-------------|
| `MEMORY.md` | Long-term durable facts | Start of every session |
| `memory/YYYY-MM-DD.md` | Daily contextual notes | Today + yesterday auto-loaded |
| `memory_search` tool | Semantic + keyword search | On-demand by agent |
| `memory_get` tool | Direct file/line retrieval | On-demand by agent |
| Compaction flush | Silent turn before compaction | When context fills |

Key insight: the agent doesn't write to memory every turn. It writes when
the user says "remember this" or when compaction forces a flush.
