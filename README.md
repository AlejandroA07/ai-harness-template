# Personal coding kit

**[Copy the setup prompt](SETUP-PROMPT.md)** into your coding agent once. Open the project first if you want it configured too. Give the agent access to this trusted folder, or keep it at `~/dev/ai-harness-template`. On another machine without the folder, the prompt can still apply your preferences and report missing files.

For just one scope, add “Personal setup only” or “This project only” before the prompt. Run it again whenever you want to check a setup. It adds missing pieces and reports conflicts, duplicates and possible cleanup. You decide what to replace.

## What stays active

- Brief teaching and a private, ignored language notebook in each Git project.
- One short personal block per client and one shared project guide, capped at 80 lines.
- Three [skills](skills/README.md) for debugging, review and security.
- [Safety checks](safety/README.md) for commands, sensitive paths, staged changes and attribution.
- [Quiet verification](verification/README.md) that skips expensive builds for prose-only edits.

Keep using Codex or Claude. Neither depends on the other. The [research notes](research/README.md) cover mobile access, optional tools and measurements.

## Maintaining this kit

Use Node 22+, Git, Gitleaks and zizmor. Run `node scripts/verify.mjs` before committing. See [the project guide](AGENTS.md) for focused checks.

Older machine installations and their records remain independent. [Migration notes](research/migration.md) explain what to check before replacing anything. The previous installer is available in [Git history](https://github.com/AlejandroA07/ai-harness-template/tree/5649c5a48e61045bb6e14fc00dc13e674595ab55).
