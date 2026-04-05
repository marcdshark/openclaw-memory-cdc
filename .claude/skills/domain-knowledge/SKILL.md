---
name: domain-knowledge
description: >
  Domain and business knowledge for all plugin modules and cross-cutting concepts.
  Load when working on any module, especially when unfamiliar with its design,
  data flow, or architectural decisions.
  TRIGGER when: (1) about to explore or research a module — check the index before grep-diving
  into source files, the doc may already answer your question; (2) about to modify or reason
  about any module under src/; (3) task involves CDC data flow, NATS, hooks, or tools.
  DO NOT TRIGGER when: only editing tests, config, CI, or non-module utility code with no domain logic.
user-invocable: true
---

# Domain Knowledge Index

This index grows over time. When you work on a module that isn't indexed here,
use `/write-docs <module_name>` to create its doc and index it.

Every doc has YAML frontmatter with `title`, `summary`, and `read_when` fields.
Use the `read_when` entries to decide which docs to load for your current task.

## Module Specs

| Module | File | When to read |
|--------|------|-------------|
| NATS | docs/specs/nats.md | Embedded server, client wrapper, JetStream config, consumers |
| Publisher | docs/specs/publisher.md | Memory diffing, CloudEvents, batching, publish hooks |
| Subscriber | docs/specs/subscriber.md | JetStream drain, dedup, daily log injection |
| Tools | docs/specs/tools.md | cdc_subscribe, cdc_unsubscribe, cdc_publish, cdc_list_topics, cdc_status |
| Config | docs/specs/config.md | Plugin config schema, hub/leaf mode, port |

## Cross-Cutting Concepts

| Concept | File | When to read |
|---------|------|-------------|
| NATS Topology | docs/concepts/nats-topology.md | Local vs remote, leaf nodes, subject scheme |
| CDC Data Flow | docs/concepts/cdc-flow.md | End-to-end publish/subscribe flow, examples |
| Agent Self-Config | docs/concepts/agent-self-config.md | Bootstrap hook, MEMORY_CDC skill, subscriptions |
| Safety | docs/concepts/safety.md | Dedup, batching, injection cap, file locking |

## Modules Needing Documentation

Modules under `src/` with no matching doc in `docs/specs/`:

!`ls -d src/*/ 2>/dev/null | sed 's|src/||;s|/||' | while read m; do [ ! -f "docs/specs/$m.md" ] && echo "- $m"; done`

Read the relevant spec before making changes to a module you haven't
worked on in this session.
