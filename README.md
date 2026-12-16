# Personal coding kit

Open your project in Codex or Claude Code and paste [the setup prompt](SETUP-PROMPT.md). Give the agent access to this trusted folder or keep it at `~/dev/ai-harness-template`.

For a narrower setup, start with “Personal setup only” or “This project only”. Rerun the prompt to check for gaps. It preserves existing settings and reports conflicts.

## Reference

- [Skills](skills/README.md) and [client safeguards](safety/README.md)
- [Pre-commit secret scanning](GIT-HOOKS.md), [verification](verification/README.md) and [GitHub checks](GITHUB.md)
- [Mobile access, optional tools and measurements](research/README.md)
- [Commands for editing this kit](AGENTS.md)

Upgrading an older installation? Read the [migration notes](research/migration.md). Switching revisions can remove the pre-commit hook from checkouts using `.githooks/`.
