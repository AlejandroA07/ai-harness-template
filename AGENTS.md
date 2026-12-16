# Coding harness

Read [the setup prompt](SETUP-PROMPT.md) before changing the baseline. Editing the kit must leave this machine’s settings untouched.

## Checks

Use Node 22+ and Git. Full verification also needs Gitleaks and zizmor.

- Prose changes need `node verification/check-docs.mjs` and a whitespace check. Test changed prompt and skill behavior.
- Test the verifier with `node --test tests/verification.test.mjs`.
- Run `node scripts/verify.mjs --full` on a clean commit. Reserve `--verbose` for diagnosis and omit successful logs.

## Boundaries

- Use a non-default branch. Keep notebooks and snapshots out of Git.
- Preserve user edits, hooks, denied paths and verification stages. Add only missing items and report conflicts or duplicates.
- Test allowed and denied cases in temporary repositories. Never modify real client settings in tests.
- Validate paths, hook requests, change lists and event data. Pass command arguments separately.
- Limit this guide to 80 lines and the personal block to 1,500 UTF-8 bytes.

[Skills](skills/README.md) · [Safety](safety/README.md) · [Verification](verification/README.md) · [Research](research/README.md)
