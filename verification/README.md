# Quiet project verification

Inspect CI, wrappers, lockfiles, scripts and tests first. Reuse an existing gate. Report any missing coverage, noisy output or conflicting shortcut for the owner. Never wrap an existing verifier recursively or silently replace it.

For a new gate on macOS or Linux, copy `gate.mjs`, `runner.mjs` and `check-docs.mjs` to `verification/` and write `scripts/verify.mjs` using the pattern below. Use Node 22 or newer. Choose real checks for **every** part of the project. Verify the commands before declaring success. If there are no meaningful checks yet, report the gap and leave the full gate failing until the project defines them.

```js
import { resolve } from 'node:path';
import { verify } from '../verification/gate.mjs';

verify({
  root: resolve(import.meta.dirname, '..'),
  isDoc: file => file === 'README.md' || file.startsWith('docs/'),
  docs: [
    { name: 'Documentation', command: process.execPath, args: ['verification/check-docs.mjs'] },
  ],
  full: [
    { name: 'Frontend tests', command: 'pnpm', args: ['frontend:test'] },
    { name: 'Frontend build', command: 'pnpm', args: ['frontend:build'] },
    { name: 'Backend', command: './mvnw', args: ['clean', 'verify'] },
    { name: 'Secrets', command: 'gitleaks', args: ['git', '--redact'] },
  ],
});
```

The example assumes a specific Java and React layout. Adapt it to the real platform, package manager, install, lint, test, build and browser commands. Keep build dependencies in order. Add zizmor for GitHub Actions. Keep checks for migrations and stable architecture boundaries where applicable. Use commands with separate arguments and secret-safe output. Never silence warnings to get a pass.

## Choosing the checks

- Only allow known prose paths in `isDoc`. Exclude Markdown consumed by programs, builds or functional tests, including prompts and fixtures. Use an empty allowlist when unsure.
- Local runs inspect staged, unstaged and untracked changes, including both sides of renames. Whitespace checks and documentation validation always run. A clean tree runs the full gate.
- For GitHub pull requests, check out the merged result with full history. Pass the event's base commit SHA as `VERIFY_BASE` to the verification step through its environment. Other events, missing comparisons and ambiguous changes run the full gate.
- The documentation check requires a root `AGENTS.md`, enforces 80 lines per guide and checks inline local links against Git paths with exact case. Keep private notes ignored. Test the checks with a broken link, a prose edit and a mixed change.

Require exit 0. Normal success prints one line plus meaningful warnings. Failures give the stage, a short diagnostic and a private temporary log. Use `--verbose` only when necessary. Keep logs local.
