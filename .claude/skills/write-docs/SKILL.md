---
name: write-docs
description: >
  Write or update documentation for a module spec or cross-cutting concept.
  Use when a module has been implemented or significantly changed and its
  docs need to be created or updated.
user-invocable: true
argument-hint: "<module_name|concept_name>"
allowed-tools: "Read Write Grep Glob Bash"
---

# Write Documentation

Write or update documentation for: **$ARGUMENTS**

## Steps

1. **Determine doc type**: If `$ARGUMENTS` matches a directory under `src/`, write to
   `docs/specs/$ARGUMENTS.md`. Otherwise, write to `docs/concepts/$ARGUMENTS.md`.

2. **Read the source**: Explore the relevant source files to understand what the module does,
   its interfaces, edge cases, and integration points.

3. **Read existing doc** (if updating): Check if the doc already exists. If so, read it and
   update rather than rewrite from scratch.

4. **Write the doc** with this frontmatter format:

```yaml
---
title: <Human-readable title>
summary: <One-line summary of what this covers>
read_when: <Comma-separated triggers for when to load this doc>
---
```

5. **Content requirements**:
   - List the source files this doc covers
   - Describe what each component does and why
   - Include data flow or sequence if applicable
   - Document edge cases and safety mechanisms
   - Reference related docs/concepts where relevant

6. **Update the domain-knowledge index**: Edit `.claude/skills/domain-knowledge/SKILL.md`
   to add or update the entry in the appropriate table (Module Specs or Cross-Cutting Concepts).

## Style

- Write for a developer who hasn't seen this code before
- Lead with what it does, then how, then edge cases
- Use code blocks for config, schemas, and examples
- Keep it factual — no filler, no "in this section we will..."
