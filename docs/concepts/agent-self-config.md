---
title: Agent Self-Configuration
summary: How agents self-configure their CDC subscriptions via the MEMORY_CDC skill and bootstrap hook.
read_when: Working on the bootstrap hook, MEMORY_CDC skill, subscription persistence, or first-boot flow.
---

# Agent Self-Configuration

Agents decide their own subscriptions. No human configuration needed.

## Core Principle

Agents self-configure — they decide their own subscriptions via the
MEMORY_CDC skill. The plugin is dumb plumbing; intelligence stays at the
edges (the agents).

## The MEMORY_CDC Skill

Installed into each agent's skills directory (declared in `openclaw.plugin.json`).
Gives the agent understanding of the network and tools to interact with it.

The skill instructs agents to:
1. Run `cdc_list_topics` to see who's in the network
2. Reason about which agents are relevant to their role
3. Subscribe selectively using `cdc_subscribe`

## Bootstrap Hook: `agent:bootstrap`

Fires before workspace bootstrap files are injected into context.

```
Agent boots for first time
  → agent:bootstrap fires
  → Plugin checks: .cdc_subscriptions.json exists?
    → No: inject MEMORY_CDC skill → agent will self-configure
    → Yes: restore subscriptions silently, no agent action needed
```

## First-Boot Flow Example

```
Agent B (QA) boots with MEMORY_CDC skill
│
▼ Agent reads its IDENTITY.md: "I am a QA agent..."
│
▼ Agent calls cdc_list_topics()
│
▼ Returns:
  ┌─────────┬──────────────────┬────────────┐
  │ Agent   │ Role             │ Last Event │
  ├─────────┼──────────────────┼────────────┤
  │ coder   │ Coding Agent     │ 2 min ago  │
  │ pm      │ Project Manager  │ 1 hr ago   │
  │ email   │ Email Assistant  │ 3 hrs ago  │
  └─────────┴──────────────────┴────────────┘
│
▼ Agent reasons: "Coder's learnings affect my tests.
  PM deadlines help me prioritize. Email is irrelevant."
│
▼ Agent calls cdc_subscribe(["coder", "pm"])
│
▼ Plugin creates durable JetStream consumers
│
▼ Subscriptions persisted to .cdc_subscriptions.json
│
▼ On subsequent boots: restored silently, no re-evaluation
```

## Subscription Persistence

`.cdc_subscriptions.json` stores:
- List of subscribed agent IDs
- `last_updated` timestamp

### Staleness Check

If the subscriptions file is older than 7 days or if `IDENTITY.md` has changed,
the `agent:bootstrap` hook triggers re-evaluation — the agent re-runs
`cdc_list_topics` and updates its subscriptions.

## Cognitive Loop Respect

The plugin never force-writes to an agent's core memory. Instead, it slips
sync blocks into the daily log and lets the agent assimilate naturally.
This respects the cognitive loop — the agent decides what's important enough
to promote to MEMORY.md.
