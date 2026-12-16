---
name: improve-codebase-architecture
description: Review architectural friction and prioritize improvements on request.
disable-model-invocation: true
---

# Architecture review

Review only on request. Start with the named problem or subsystem. Without a target, use recent changes to pick a focused area and state the scope. Review the entire repository only when asked.

## Investigate

- Inspect relevant callers, tests, glossary entries and decisions. Check current behavior against the code. Explain any conflict with an existing decision.
- Look for duplicated business rules, changes scattered across modules, dependencies that make testing difficult and wrappers that add no value. Trace a concrete example to its impact.
- Consider whether simplifying a layer eliminates complexity or pushes it onto callers. Preserve behavior and regression coverage. Consult `codebase-design` if available for difficult interface choices.

## Report

Default to a concise reply in chat. Rank findings by impact and recommend where to start. For each, cite the affected path and line, explain the problem and impact, propose the smallest useful change and estimate effort with a brief reason. State material gaps. If nothing warrants action, say so.

Read [HTML-REPORT.md](HTML-REPORT.md) only for an explicitly requested visual or HTML report. Keep the review read-only apart from requested output. Leave implementation, documentation edits, interviews and delegation to explicit requests.
