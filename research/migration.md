# Moving from the old installation

## What to preserve

The [previous implementation](https://github.com/AlejandroA07/ai-harness-template/tree/5649c5a48e61045bb6e14fc00dc13e674595ab55) includes the installer, migration code, catalogs, architecture views and old tests. Its machine installations use their own files and ownership records. Keep them intact until a separate, reviewed change. Do not remove a store while skills or hooks still point into it.

The December 2026 local audit stopped at a saved Windows control that the newer validator did not recognize. Both installed guard handlers passed direct positive and negative simulations but differed from the current sources. Check all three guard files together, activation and interactive trust before considering an upgrade.

## Separate adoption decisions

1. **Personal settings** — Compare the two instruction files and the prompt. The old Codex file had 3,898 bytes, including 2,608 bytes of documentation lookup guidance. The Claude file had 1,440 bytes and a different docs exception. Preserve unrelated preferences. Review tool overlaps, disabled tools and client-managed settings.
2. **Skills** — Both user installations exposed 22 managed entries. The library now has 20 after the two older grilling variants were combined. Compare behavior before retiring links. Check separately for client-provided skills. The old review workflow always delegated twice. The revised workflow reviews in the current conversation unless asked to split it.
3. **Chess Tweek** — Preserve its project-specific rules, 80-line check, architecture tests, Java and frontend checks and two-platform CI. Check the notebook exclusion first. Review duplicate security checklists, formatting hooks, obsolete commands and extra local modes. Quiet the verifier only after proving the same checks still run.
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
