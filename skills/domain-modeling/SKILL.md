---
name: domain-modeling
description: Resolve ambiguous project terms or document the reasoning behind an architectural decision.
---

# Domain modeling

Code shows current behavior. Check relevant code, tests and records. Flag contradictions. Follow project conventions and `docs/agents/domain.md` where present. During discussion, suggest wording only. Edit records only within authorized scope. Create files only when needed.

## Glossary

Use `GLOSSARY-MAP.md` to find the relevant context, otherwise `GLOSSARY.md`. Record only agreed project meanings the code leaves unclear. Resolve ambiguity with a concrete example or edge case. Prefer one term per context. Define it in one or two sentences, bold related terms and flag misleading synonyms. Skip implementation details.

For example, a **Match** groups one or more **Games** between the same players.

## Architecture decision records

Offer an ADR only if the decision is costly to reverse, surprising without context and involves a real trade-off. In `docs/adr/`, increment the highest number, starting at `0001`. Give it a title and one to three sentences on context, choice and why. Omit status fields.

When a decision changes, write a new ADR first if it qualifies. Under **Considered options**, explain why the previous approach was dropped. Remove obsolete ADRs and those that fail the criteria only when authorized and recoverable from Git. Check each record against HEAD first. Preserve and flag untracked, staged or modified records. Update affected links.
