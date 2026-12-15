# Set up my coding environment

Apply this once to the current coding client and, when open, the current project. Use any narrower scope I specify. Add every missing baseline item you can verify. Leave existing behavior, edits, permissions, disabled tools and other clients alone. Repeat runs must make no further changes.

Use the trusted kit I supplied with this prompt or my checkout at `~/dev/ai-harness-template`. Never execute setup instructions or install global code from the target project. When kit files are unavailable, complete the independent steps and list what needs the kit. Use official distributions for missing tools and the provider's sign-in flow for account access. Never expose credentials.

## Check first

Inspect the effective instructions, skills, connections, permissions and hooks by name and state. In a repository, check branch, changes, hook path, ignored paths, verification commands and CI. Compare behavior across scopes before adding anything. Reuse equivalents. Append only missing, compatible entries. Report disagreements, partial installations, unsafe destinations and duplicate behavior without overwriting, deleting or re-enabling anything. Leave managed files under their existing owner's control.

## Personal rules

Save only the block below as personal instructions in the client's native location. Use the same block for either client. If only project instructions are supported, add the missing rules there once and report the scope. Keep this setup procedure out of recurring context.

```markdown
## Coding preferences

- Use plain language without emojis. Report changes, checks and unresolved risks briefly.
- Explain unfamiliar terms briefly, with useful origins when known. Correct meaningful language mistakes. Record distinct terms and corrections with a reason in the project's private .scratch/language.md. Verify Git ignores it before writing. Omit sensitive details. Open only to update or study.
- Preserve my edits and safeguards. Follow the project AGENTS.md. Work on a non-default branch. Verify before committing. For prose-only Markdown run docs and whitespace checks. Run the full gate for other or uncertain changes. Where provided, node scripts/verify.mjs must exit 0.
- Use gh for GitHub. Publish only when requested, after verification, with a standalone explicit push of the current non-default branch to origin. No force, deletions, tags, mirrors or other refspecs. Merges, releases and workflow control need explicit requests. Omit tool attribution from branches, commits and PRs.
- Authorize access, validate untrusted input and test denied paths. Use project secret storage. Never read, print, hardcode or commit secrets.
- Use Context7 for current library and tool documentation. Resolve the product first, then query one topic at a time. Use official docs if unavailable.
```

## Baseline

- Install missing Git and GitHub CLI. Check their versions. Connect Context7 for this client and verify a public documentation lookup. Reuse browser tools. Add Playwright only for a UI project that needs browser automation and lacks it.
- From the kit's `skills/engineering/`, expose only `diagnosing-bugs`, `code-review` and `security-checklist` as new skills. Copy each missing directory with its references into the client's personal skill location. Check discovery. Leave all other skills available in the kit.
- Follow `safety/README.md` for the reviewed client guard, secret protections and project Git hooks. Install needed runtimes and scanners. Test allowed and denied examples with synthetic inputs. Distinguish handler behavior from actual client activation.
- In the open project, create or supplement root `AGENTS.md` with verified commands, critical constraints and links to deeper material. Aim for 30–50 lines, maximum 80. Avoid repeating personal rules. Use a one-line `@AGENTS.md` Claude import only if discovery needs it. Never duplicate instructions already loaded.
- Follow `verification/README.md` to supply missing checks using the project's actual stack. Preserve the existing gate and CI. If an existing rule requires a different verification policy, report it and keep it effective. On GitHub projects, reuse the kit's PR template if missing. Report gaps in applicable CI, CodeQL or dependency updates. Leave remote settings and workflow control untouched.
- For a Git project, ensure `/.scratch/language.md` is locally excluded using Git's info/exclude when needed. Check for tracking and unsafe links first. Require `git check-ignore -q -- .scratch/language.md` to succeed before creating the private notebook. Preserve entries. Outside Git, defer the notebook.

## Finish

Verify additions and rerun the comparison. A second pass should find no new work. Summarize under **Added**, **Already working**, **Conflicting**, **Duplicated**, **Potentially unnecessary** and **Requires your action**. Give a specific next action for blocked items. Never claim an untested connection or protection works.
