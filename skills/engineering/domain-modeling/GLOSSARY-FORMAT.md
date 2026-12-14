# GLOSSARY.md Format

Follow the layout declared by `docs/agents/domain.md`. Without that contract, use a root `GLOSSARY.md`; if a root `GLOSSARY-MAP.md` exists, follow it to the relevant context file.

## Default structure

```md
# {Context Name}

{One or two sentences describing this context.}

## Language

**Order**:
{One or two sentences defining the term.}
_Avoid_: Purchase, transaction
```

## Rules

- Record only project-specific domain concepts.
- Define what a term is in one or two sentences.
- Choose one canonical term and list genuinely ambiguous synonyms under `_Avoid_`.
- Group terms only when a natural cluster improves navigation.
- Keep specifications, implementation details, and general programming concepts out of the glossary.
