---
name: diagnosing-bugs
description: Use on request to diagnose a hard bug or performance regression.
---

# Diagnosing Bugs

Diagnose first. Fix only when authorized. Never read or capture secrets. Keep raw diagnostics local and share only minimal redacted evidence.

## Reproduce

Reproduce the exact symptom before proposing a cause. Prefer a repeatable test, replay or browser check. If human input is unavoidable, ask for the smallest action and a redacted observation. Keep sign-in private. If blocked, report what you tried and what's missing.

For intermittent bugs, measure the failure rate. For slowdowns, establish a baseline and compare profiles or revisions.

## Isolate

Simplify complex cases one change at a time, keeping the original for comparison. Test the likeliest cause first. Predict what would rule it out, then vary one factor and observe the result.

If you deliberately trigger a failure, diff your edits against an untouched copy to confirm the intended change. Remove only your temporary edits and diagnostics on every exit.

Report the cause, impact and evidence or explain what remains uncertain. Stop for diagnosis-only requests.

## Repair

Write a regression test when possible. Confirm it fails for the expected reason or explain the coverage gap. Apply the smallest safe fix. Rerun the test and original reproduction. Follow project verification rules.
