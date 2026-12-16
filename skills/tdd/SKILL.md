---
name: tdd
description: Build or fix behavior test-first, especially business rules, permissions and regressions.
---

# Test-driven development

Choose the narrowest public interface that demonstrates the behavior. Use existing project conventions. Consult the glossary or design decisions only when relevant. Ask only when the choice affects requirements, architecture or significant trade-offs. In that case, explain what each option covers and misses.

## One behavior at a time

1. Write one focused test named for an observable result. For a bug, reproduce the real failure. Include denied access or boundary cases where relevant, each in its own cycle.
2. Run the test before changing production code. Confirm it fails for the expected reason. If it passes or fails during setup, investigate before proceeding.
3. Make the smallest change that satisfies the behavior. Rerun the focused test and affected checks. Keep existing protections and assertions intact.
4. Repeat for the next behavior. Follow the project's verification schedule.

## Reliable tests

- Derive expected results independently from requirements or worked examples. For prices of 10 and 5, expect 15 instead of repeating the calculation.
- Assert outcomes through the public interface. Avoid private methods, internal call counts and unrelated database queries.
- Prefer real collaborators and isolated test databases. Substitute external services, clocks or randomness when necessary. Inject dependencies through small, operation-specific interfaces.
- Match simulated responses, errors and side effects to documented contracts, sanitized real examples or contract tests.
