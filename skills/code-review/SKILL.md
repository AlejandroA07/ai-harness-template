---
name: code-review
description: Review a PR, branch, staged patch or local changes on request.
---

# Code Review

Leave files unchanged unless asked to edit.

## Scope

- PR or branch — resolve the base and tip to commits. Use `git diff <base>...<tip>` and read context at the tip. Ask if the base is unclear.
- Staged — `git diff --cached`. Read context from the index.
- Local work — check staged and unstaged (`git diff`) separately. Include `git ls-files --others --exclude-standard -z` even if both diffs are empty.

First list each diff with `--raw -z --no-renames`. Screen paths and file types on both sides before reading. Skip secrets, symlinks and private files. For patches use `git --literal-pathspecs diff --no-renames --no-ext-diff --no-textconv <scope> -- <safe paths>`. Skip empty selections.

## Review

Check changed behavior against project rules and the supplied or directly linked ticket or spec. Flag concrete regressions, unmet requirements and maintenance risks. Reuse automated results for mechanical checks.

Report only actionable findings supported by evidence, highest severity first. Give file, line, trigger and impact. Cite violated rules. Mention material verification gaps even if clear. Keep a clean report to one sentence.
