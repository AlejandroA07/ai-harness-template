---
name: to-tickets
description: Split a plan, discussion or issue into verifiable tasks with real dependencies.
---

# Tickets

Use the discussion or supplied plan. For an issue, read its description and linked specification if present. Check relevant code, decisions and tracker conventions. Keep one task if it delivers the whole outcome.

Draft in chat in dependency order. For each ticket, give a short title, deliverable, testable acceptance criteria and direct blockers. Include a parent title and reference when applicable. Distinguish prerequisites from related work. Check for cycles, missing prerequisites and uncovered requirements. Mark unresolved decisions. Ask only when they prevent a useful draft.

Prefer small end-to-end changes that can be verified independently. Split out preparatory work only when needed. For a wide migration, add the compatible replacement first, migrate callers in verifiable batches, then remove the old form once all callers have moved. Include final integration checks.

## Delivery

Publish only on explicit request. Prefer GitHub Issues for persistent work, following project conventions. Check for duplicates. Create blockers first and use real IDs. Record dependencies in text unless verified native links already convey them. Change relationships, labels, assignments or issue state only with explicit authorization. Preserve parent issues.

Write local files only on request. Avoid duplicate tracking. Report partial delivery. Stop unless implementation was also requested.
