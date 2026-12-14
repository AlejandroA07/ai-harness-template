---
name: diagnosing-bugs
description: Diagnose a hard bug or performance regression through a reproducible feedback loop.
---

# Diagnosing Bugs

Use this formal workflow only when the user invokes it. Diagnosis does not authorize implementing a fix; continue into repair only when the request includes it.

## Safe evidence

Keep raw diagnostic data local. Never read or capture secrets in order to redact them later. Use environment-variable references or the project's secret mechanism, and quote only the smallest already-redacted output needed to establish the result.

## 1. Establish a tight loop

Before forming a theory, run one command that reproduces the user's exact symptom and can turn green when it is fixed. Prefer an existing focused test. Other useful seams include a CLI or HTTP fixture, browser assertion, captured-event replay, small harness, fuzz loop, `git bisect run`, or old-versus-new comparison.

The loop is ready when it is:

- **red-capable**: it asserts the reported failure, not merely a crash;
- **repeatable**: deterministic, or reliably raises a flake's reproduction rate;
- **focused**: fast enough to run after every probe;
- **unattended**: runnable without user steering.

Use the Bash or PowerShell HITL template only when human interaction is unavoidable. If no safe red-capable loop can be built, stop and request the missing access, approved instrumentation, or an already-redacted artifact.

## 2. Reproduce and minimize

Run the loop and confirm it catches the reported symptom. Remove inputs, callers, configuration, and setup one at a time until every remaining part is necessary.

## 3. Test hypotheses

Rank two to five falsifiable causes. For each, state the observation that would support or reject it, then change one variable at a time. Prefer debugger inspection or targeted instrumentation. Tag temporary diagnostics so cleanup is searchable. For performance regressions, measure a baseline and compare profiles or revisions instead of adding broad logs.

## 4. Conclude or repair

When the evidence identifies the cause, report the root cause, supporting observation, and affected behavior. For diagnosis-only requests, stop here.

When a fix is authorized:

1. Turn the minimized reproduction into a regression test at the real behavioral seam when one exists.
2. Apply the smallest safe fix.
3. Run the regression test, the original loop, and the project's verification command.
4. Remove temporary instrumentation and diagnostic artifacts created for the investigation.

If no reliable test seam exists, report that architectural limitation instead of adding a shallow test. Mention useful architectural follow-up without invoking another workflow automatically.
