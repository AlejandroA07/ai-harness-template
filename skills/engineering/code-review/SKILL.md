---
name: code-review
description: Review a branch or staged patch against repository standards and its specification.
---

# Code Review

Use this formal two-axis review only when the user invokes it.

## 1. Fix the review scope

- For a staged implementation, use `git diff --cached`.
- For a branch, require a user-supplied fixed point and use `git diff <fixed-point>...HEAD` plus `git log <fixed-point>..HEAD --oneline`.

Confirm the fixed point resolves and the chosen diff is non-empty before reviewing.

## 2. Find the evidence

For **Standards**, read the repository's applicable instructions and engineering standards. Review the diff for actionable correctness, maintainability, and documented-standard problems. Do not repeat checks already enforced by deterministic tooling.

For **Spec**, use the active ticket or specification when supplied. Otherwise check issue references in commits, a user-supplied path, or a matching document under `docs/`, `specs/`, or `.scratch/`. Read `docs/agents/issue-tracker.md` when it exists; otherwise use GitHub Issues for a GitHub remote or local Markdown under `.scratch/`. If no specification exists, report that the Spec axis was unavailable.

## 3. Review once

Review both axes in the current agent. Use parallel reviewers only when the user explicitly requests them.

Report only actionable findings, ordered by severity, with file and line evidence. Keep the axes separate under `## Standards` and `## Spec`. If an axis has no findings, say so plainly. End with the finding count for each axis.
