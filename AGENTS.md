# Coding harness

This repository holds a reusable setup prompt, skills and local safety checks.
Read [the setup prompt](SETUP-PROMPT.md) when changing the baseline.
Do not apply it to this machine as a side effect of editing it.

## Commands

- Use Node 22 or newer and Git. The full gate also requires Gitleaks and zizmor.
- Run a focused test with `node --test tests/gate.test.mjs`.
- Check documentation with `node verification/check-docs.mjs`.
- Finish with `node scripts/verify.mjs`. Only exit 0 passes.
- Add `--verbose` for diagnosis. Keep successful logs out of the conversation.

## Boundaries

- Work on a non-default branch. Keep private notebook entries and snapshots out of Git.
- Preserve existing hooks, denied paths, verification stages and user changes.
- Use temporary repositories for tests. Never modify real client settings in a test.
- Treat paths, hook requests, change lists and event data as untrusted.
- Keep command arguments separate and test denial as well as success.
- Keep this guide within 80 lines and the personal block within 1,500 UTF-8 bytes.
- The prompt and skill Markdown affect behavior. Changes require the full gate.
- Keep setup additive. Conflicts and duplicates belong in the report.

## References

- [Skill selection](skills/README.md)
- [Safety checks](safety/README.md)
- [Project verification](verification/README.md)
- [Research and measurements](research/README.md)
