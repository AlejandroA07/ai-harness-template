---
name: codebase-design
description: Design a module interface or resolve a dependency or testability problem.
---

# Codebase Design

Design **deep modules**: substantial behavior behind a small interface, placed at a useful seam and tested through that interface. Use this vocabulary when it adds precision while preserving the repository's established technical and domain language.

## Vocabulary

- **Module**: anything with an interface and an implementation, from a function to a package or tier-spanning slice.
- **Interface**: everything a caller must know, including operations, invariants, ordering, errors, configuration, and relevant performance characteristics.
- **Implementation**: behavior hidden inside the module.
- **Depth**: leverage delivered through the interface. A deep module hides substantial complexity; a shallow one exposes nearly as much complexity as it contains.
- **Seam**: a place where behavior can vary without editing its callers.
- **Adapter**: an implementation that satisfies an interface at a seam.
- **Leverage**: capability callers gain per interface concept they must learn.
- **Locality**: related behavior, changes, bugs, and tests concentrated in one place.

## Principles

- **Deletion test**: imagine removing the module. If its complexity disappears, it was probably pass-through structure. If the complexity spreads across callers, the module was providing locality.
- **Interface as test surface**: callers and tests should exercise the same interface. Tests that must reach past it indicate a weak seam or interface.
- **Real variation earns a seam**: one adapter is hypothetical; two meaningful adapters make the seam concrete.
- **Depth is leverage, not line count**: judge what the interface hides and enables, not implementation size.

When proposing a design, state the interface, what it hides, where the seam sits, which callers gain leverage, and how tests observe behavior.

## Focused references

- For dependency categories and deepening tests, read [DEEPENING.md](DEEPENING.md).
- When the user wants alternative interfaces, read [DESIGN-IT-TWICE.md](DESIGN-IT-TWICE.md).
