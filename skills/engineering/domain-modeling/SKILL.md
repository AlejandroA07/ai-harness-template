---
name: domain-modeling
description: Resolve domain vocabulary and record important design decisions.
---

# Domain Modeling

Use this shared discipline when the model itself is changing, not merely when another task reads existing vocabulary.

## Locate the domain records

Read `docs/agents/domain.md` when it exists; it declares the repository's domain-document layout. Otherwise use `GLOSSARY-MAP.md` when present, then fall back to a root `GLOSSARY.md` and `docs/adr/`.

Create missing artifacts lazily and only when the current task authorizes repository changes.

## Resolve terminology

1. Read the relevant glossary entries and decisions.
2. Surface material conflicts or overloaded terms instead of silently choosing a meaning.
3. Test uncertain relationships with concrete scenarios and edge cases.
4. Compare claims with the code when the implementation can confirm or contradict them.
5. Settle one canonical meaning with the user.

When writes are authorized, record each agreed term while it is fresh. Otherwise propose the exact wording without editing files. Use [GLOSSARY-FORMAT.md](GLOSSARY-FORMAT.md) when writing.

The glossary contains project-specific domain concepts. Keep specifications, implementation mechanics, and general programming vocabulary elsewhere.

## Record durable decisions

Use [ADR-FORMAT.md](ADR-FORMAT.md) to decide whether a choice warrants a record and to write it. Offer an ADR rather than assuming permission. Follow an existing project convention when it differs from the fallback format.
