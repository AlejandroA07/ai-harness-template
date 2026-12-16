# Set up quiet verification

Inspect project commands and CI. Reuse an existing verifier. Report conflicts, missing checks and noisy output. Never overwrite or recursively wrap it.

For a new gate on macOS or Linux, use Node 22+ and Git. Copy `verify.mjs` and `check-docs.mjs` to `verification/`. Adapt this entry point in `scripts/verify.mjs`. Leave `full` empty until real project checks are available so setup cannot pass by accident.

```js
import { resolve } from 'node:path';
import { verify } from '../verification/verify.mjs';

verify({
  root: resolve(import.meta.dirname, '..'),
  isDoc: file => file === 'README.md',
  docs: [{ name: 'Documentation', command: process.execPath, args: ['verification/check-docs.mjs'] }],
  full: [
    // Add each verified project command as { name, command, args } in dependency order.
  ],
});
```

- Include applicable install, lint, test, build, browser, migration and architecture checks for every component. Keep arguments separate and logs free of secrets.
- Keep local scans. Add Gitleaks with `args: ['git', '--redact', '--no-color']` and `failOnStderr: /\bERR\b|\b0 commits scanned\b/`. Include zizmor for GitHub Actions. Delegate CI scans only to equivalent required jobs.
- Limit `isDoc` to known prose. Exclude prompts, fixtures and application data. Use `() => false` when unsure. Require a root `AGENTS.md`, at most 80 lines per guide, and valid case-sensitive local links.

## Check the setup

- `node scripts/verify.mjs` checks whitespace and docs. Only prose edits skip full checks. Test a broken link, prose edit and mixed edit.
- `node scripts/verify.mjs --full` requires the same clean commit before and after all checks. Local committed whitespace uses the merge base with `origin/HEAD` or the whole tree when absent. Preserve unrelated edits in their checkout.
- For pull requests, check out the merged result with full history. Pass the event’s base SHA as `VERIFY_BASE` through the step environment. Use automatic mode. Missing or invalid comparisons run full checks.
- Require exit 0. Keep warnings visible, failure logs private and `--verbose` for diagnosis.
