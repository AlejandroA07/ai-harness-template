# ADR Format

Follow the project's existing decision-record convention. Without one, store sequentially numbered files under `docs/adr/`, such as `0001-event-sourced-orders.md`, creating the directory only when needed.

## Eligibility

Write an ADR only when the decision is:

1. hard or costly to reverse;
2. surprising without its context;
3. the result of a real trade-off.

## Default template

```md
# {Short decision title}

{In one to three sentences: the context, the decision, and why it was chosen.}
```

Add status, considered options, or consequences only when they help a future reader. Record the durable decision, not temporary implementation mechanics, current function names, control flow, or values that can be read directly from code.
