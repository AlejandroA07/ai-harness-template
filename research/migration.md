# Moving from the old installation

## Existing kit checkouts

New clones use [the pre-commit prompt](../GIT-HOOKS.md). For older kit checkouts where `git rev-parse --git-path hooks` reports `.githooks`, check that `pre-commit` remains executable after updates or branch switches. Leave working files and Git settings alone.

If missing, review and restore only [the former pre-commit hook](https://github.com/AlejandroA07/ai-harness-template/blob/40506e52a7c9f7a081dce8e42cf79f412c5b2d70/.githooks/pre-commit). Check that the destination is private and free of symlinks. Restore its executable bit and confirm Git finds it before committing. This hook uses the kit's root `safety/` files.

## What to preserve

The [previous implementation](https://github.com/AlejandroA07/ai-harness-template/tree/5649c5a48e61045bb6e14fc00dc13e674595ab55) includes the installer, migration code, catalogs, architecture views and old tests. Its machine installations use their own files and ownership records. Keep them intact until a separate, reviewed change. Do not remove a store while skills or hooks still point into it.

The December 2026 machine audit exited 1 because the saved receipt listed a retired control. The [validator](https://github.com/AlejandroA07/ai-harness-template/blob/5649c5a48e61045bb6e14fc00dc13e674595ab55/scripts/full-profile-controls.mjs) reported `Invalid full-profile control ownership`. Leave the receipt intact. Repository verification runs independently.

Both installed guards accepted an empty tool request that the kit rejects. Review all three guard files together and check client activation and trust separately.

Point personal setup references directly to [SETUP-PROMPT.md](../SETUP-PROMPT.md). For new projects, default to “This project only” so personal settings stay unchanged.

## Separate adoption decisions

1. **Personal settings** — Compare the two instruction files and the prompt. The old Codex file had 3,898 bytes, including 2,608 bytes of documentation lookup guidance. The Claude file had 1,440 bytes and a different docs exception. Preserve unrelated preferences. Review tool overlaps, disabled tools and client-managed settings.
2. **Skills** — Both user installations exposed 22 managed entries. The kit now has 16 skills with three selected for new setups. Compare behavior before retiring links. Check separately for client-provided skills.
3. **Chess Tweek** — Preserve its project-specific rules, 80-line check, architecture tests, Java and frontend checks. Check the notebook exclusion first. Review duplicate security checklists, formatting hooks, obsolete commands and extra local modes. Quiet the verifier only after proving the same checks still run.
4. **Further projects** — Apply the prompt in the selected project only. Reconcile each report before replacing managed settings. Never sweep unrelated repositories.

## Compatibility

[Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md) reads personal and project instructions. [Claude Code](https://code.claude.com/docs/en/memory#agents-md) supports direct project discovery from version 2.1.277 subject to settings and other instruction files. Check actual loading before adding an import.

## Local comparison, December 15, 2026

Counts below use the same OpenAI `o200k_base` tokenizer on the actual Markdown for each alternative. For the last three rows, the input is the Codex personal file plus one skill body. These are counts of the selected text. They exclude client instructions, tools, chat history and output.

| Text | Installed | Proposed |
| --- | ---: | ---: |
| Codex personal rules | 863 | 260 |
| Claude personal rules, using the same comparison encoding | 294 | 260 |
| Review | 2,436 | 590 |
| Debugging | 2,988 | 791 |
| Security checklist | 1,534 | 896 |

In disposable directories, a manual setup rehearsal preserved a conflicting rule and a customized skill. Repeating the file steps left 27 checked files unchanged, including the ignored notebook. A separate sample ran Java 25 and a React render, skipped both for a prose change, and failed on an intentional frontend error with a private diagnostic log. These checks cover files and commands. Actual client discovery, interactive approvals and end-to-end session consumption still need a live comparison.
