---
paths:
  - "docs/**"
---

# Documentation Conventions

## Structure

- **`docs/specs/`**: One file per `src/` module directory. Describes what the module does,
  its interfaces, data flow, and edge cases. This is the source of truth for design intent.
- **`docs/concepts/`**: Cross-cutting concepts that span multiple modules. Architectural
  decisions, data flow diagrams, safety mechanisms.

## Frontmatter

Every doc must have YAML frontmatter:

```yaml
---
title: Human-readable title
summary: One-line description (used by domain-knowledge skill to decide relevance)
read_when: Comma-separated triggers for when to load this doc
---
```

## Style

- Lead with what it does, then how, then edge cases
- List the source files the doc covers
- Use code blocks for config, schemas, and flow diagrams
- Reference related docs where relevant
- No filler — every sentence should inform a decision

## When to Update

- After implementing or significantly changing a module
- After changing interfaces, data flow, or edge case handling
- After architectural decisions that affect cross-cutting concepts
- Use `/write-docs <name>` to create or update docs
