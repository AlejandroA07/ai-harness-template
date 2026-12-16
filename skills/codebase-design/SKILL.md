---
name: codebase-design
description: Design or simplify a module interface, dependency or test boundary when the choice is consequential.
---

# Codebase design

Start with the behavior callers need. Inspect relevant callers, tests and existing decisions. Use project patterns and terminology. Prefer the simplest design that solves the current problem, including keeping the existing design.

## Shape the interface

- A deep module hides substantial complexity behind a small interface. Include everything callers must know, such as inputs, results, ordering, invariants, errors and relevant performance constraints.
- Apply the deletion test mentally. If removing a wrapper eliminates complexity, consider simplifying it. If the same rules would spread across callers, keep them together. Explain what callers gain (leverage) and where future changes concentrate (locality).
- Introduce a seam (a point where behavior can vary) for a demonstrated need such as isolating external effects. An adapter connects a dependency there. Avoid speculative layers and fixed adapter counts.

## Preserve behavior

- Exercise observable outcomes through the public interface. Test pure logic directly. Prefer isolated local dependencies where practical. For remote calls, isolate transport and match test substitutes to the real contract.
- Check compatibility with existing callers, stored data and integrations. Account for migration cost and any rollout constraints.
- Preserve regression coverage. Remove a redundant test only when authorized by project rules and task scope, after demonstrating equivalent or stronger coverage, including failure cases. Keep it when uncertain.

## Compare when useful

For a meaningful trade-off or a requested comparison, show distinct options with a short caller example each. Compare complexity, testability and migration cost against the same requirements. Recommend one in plain language. Use parallel agents only on explicit request, each with a fresh context and the same constraints.
