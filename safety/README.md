# Safety checks

Use only reviewed files from the trusted kit. Preserve existing controls and permission prompts. Never replace a handler, change an existing hook path, grant blanket approvals or trust an unknown executable. Report any conflict. A successful direct test proves the handler works. Client activation needs separate evidence.

## Personal guard

1. Install Node 22+ if missing. In a private, user-owned directory outside any project, copy `guard-git.mjs`, `guard-policy.mjs` and `secret-policy.mjs` together. Reject symlinks, shared writable paths and version mixtures. If a guard already exists, compare all three files and report differences.
2. Register a missing `PreToolUse` command with the current client's documented user settings. Run Node with the absolute guard path as a separate argument, allowing 10 seconds. Prefer argument arrays. Where only command strings work, use a safely quoted, literal path appropriate to that shell. Avoid shell expansion. Preserve all unrelated handlers.
3. Match `Bash` in both clients and `Read` in Claude Code. Add a Codex read matcher only for a confirmed tool that supplies `file_path`. Merge missing Claude read denials from `claudeSecretDenials('machine')` in `secret-policy.mjs`. Disable permission bypass if unset.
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

Push checks use the local `origin/HEAD`. If missing or stale, confirm the remote and refresh it with `git remote set-head origin --auto` before pushing. Keep branch protection on the server.

## Pre-commit hook

Use [the pre-commit prompt](../GIT-HOOKS.md). Preserve existing history scans, workflow checks, CodeQL and dependency updates.
