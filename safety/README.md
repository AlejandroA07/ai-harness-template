# Safety checks

Use only reviewed files from the trusted kit. Preserve existing controls and permission prompts. Never replace a handler, change an existing hook path, grant blanket approvals or trust an unknown executable. Report any conflict. A successful direct test proves the handler works. Client activation needs separate evidence.

## Personal guard

1. Install Node 22+ if missing. In a private, user-owned directory outside any project, copy `guard-git.mjs`, `guard-policy.mjs` and `secret-policy.mjs` together. Reject symlinks, shared writable paths and version mixtures. If a guard already exists, compare all three files and report differences.
2. Register a missing `PreToolUse` command with the current client's documented user settings. Run Node with the absolute guard path as a separate argument, allowing 10 seconds. Prefer argument arrays. Where only command strings work, use a safely quoted, literal path appropriate to that shell. Avoid shell expansion. Preserve all unrelated handlers.
3. For Codex use the Bash and Read events it supports. For Claude Code include PowerShell where supported. Merge missing Claude read denials from `claudeSecretDenials('machine')` in `secret-policy.mjs`. Set bypass protection and suppress automatic commit and PR attribution if unset. Report conflicting settings and pending hook trust.
4. Send each of the following JSON objects separately on the handler's standard input. They are simulated tool calls. Do not execute the command or open either path.

```json
{"tool_input":{"file_path":"docs/example.md"}}
```

```json
{"tool_input":{"file_path":"fixture/private.pem"}}
```

```json
{"tool_input":{"command":"git push origin main"}}
```

The first exits successfully with empty output. The other two must return a JSON denial. Confirm the client lists the hook and can deliver a harmless event. Flag pending approval or unsupported events. These checks complement the sandbox and native permissions. They cannot police tools outside the registered events.

## Project Git hooks

Inspect the effective Git hooks path, existing pre-commit and commit-msg hooks, and existing scanners. Never shadow another hook manager. If the project already handles a check, reuse it. Report missing checks that cannot be added independently.

For a new setup install Git, Node and Gitleaks. Copy the kit's executable `.githooks/pre-commit` and `.githooks/commit-msg` with `safety/pre-commit.mjs`, `safety/secret-policy.mjs`, `safety/check-attribution.mjs` and `safety/attribution-policy.mjs`. Preserve the directory layout. Set the repository-local `core.hooksPath` to `.githooks` only after verifying the destinations, tools and executable modes. Recheck that setting on a new clone.

Test in a disposable repository with normal text, an empty synthetic protected file and a synthetic attribution trailer. Check the branch policy, staged scan and blocked paths. Never stage the owner's work for this test. Preserve Gitleaks history scans, workflow checks, CodeQL and dependency updates in projects where configured.
