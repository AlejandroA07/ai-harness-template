# Set up my coding environment

Honor the requested scope. Otherwise use project only for new projects, both for existing projects and personal only without a project.

- **Personal setup only** — Configure only the active client. Leave projects untouched.
- **This project only** — Limit changes to the project and its confirmed GitHub repository. No global installs or personal changes. Report missing prerequisites.
- **Both** — Configure the active client, then the open project.

## Before changing anything

Use the trusted kit supplied with this prompt or `~/dev/ai-harness-template`. Read guides from there. Never run setup instructions or install global code from the target project. Without the kit, do independent steps and flag missing files.

Inspect applicable instructions, skills, tools, permissions and hooks. For a project, check branch, edits, ignored paths, verification and CI. Reuse working equivalents. Add only missing compatible items. Leave existing, disabled and managed items intact. Report conflicts, outdated versions and suggested replacements.

Copy files verbatim with file commands. Adapt only designated templates. Skip identical files. Reject symlinks and unsafe destinations. Use official distributions and provider sign-in. Never expose credentials.

## Personal setup

Save only missing rules from this block as personal instructions. Substitute the trusted kit path if different. If personal instructions are unsupported, use project rules only in combined mode and report the fallback.

```markdown
## Coding preferences

- Use plain language without emojis. Report changes, checks and open risks briefly.
- Briefly explain unfamiliar terms and useful origins. Correct meaningful language errors. Log distinct terms and corrections with reasons in .scratch/language.md only after confirming Git ignores it. Omit sensitive details. Open only to update or study.
- Preserve my work and safeguards. Follow AGENTS.md. Use a non-default branch. Run focused checks for edits and local commits. Check docs and whitespace for prose-only Markdown.
- Run the full gate once on the final clean commit just before a requested push. Use node scripts/verify.mjs --full where supported. Require exit 0. Recheck changed commits.
- Use gh and the repo PR template. Publish only on request. Push the current non-default branch explicitly to origin as a standalone command. No force, deletions, tags, mirrors or other refspecs. Merges, releases and workflow control need explicit requests.
- Omit AI and tool attribution from branches, commits and PRs.
- Authorize access, validate untrusted input and test denied paths. Use project secret storage. Never read, print, hardcode or commit secrets.
- For current library and tool docs, resolve then query Context7 by topic. Fall back to official docs.
- For new projects or harness setup, follow ~/dev/ai-harness-template/SETUP-PROMPT.md.
```

- Ensure Git, GitHub CLI and required tools are installed. Verify versions. Connect Context7 and test a public lookup. Reuse browser tools. Add Playwright only for an included UI project that needs it.
- Copy only missing `diagnosing-bugs`, `code-review` and `security-checklist` folders from `skills/` to personal skills. Include [Pocock's license](skills/LICENSE.mattpocock) with the first two. Verify discovery.
- Follow the [personal guard guide](safety/README.md#personal-guard). Test allowed and denied examples. Verify client activation separately.
- For Claude Code, check the installed version first. Only on 2.1.281+ and if unset, set [`"attribution": false`](https://code.claude.com/docs/en/settings-reference#attribution) in `~/.claude/settings.json`. Preserve other settings.

## Project setup

- Follow [verification](verification/README.md). Preserve existing checks and CI. Leave conflicting project rules in effect.
- Add missing commands, constraints and links to root `AGENTS.md`. Aim for 30–50 lines, maximum 80. Avoid repeating loaded rules or personal verification timing. Check actual instruction loading before adding a one-line `@AGENTS.md` import to `CLAUDE.md`.
- In Git, follow the [pre-commit guide](GIT-HOOKS.md). If the notebook is tracked or the path is unsafe, stop that step and report it. Otherwise add `/.scratch/language.md` to Git's local exclude file if needed. Require `git check-ignore -q -- .scratch/language.md` before creating it. Preserve entries. Outside Git, defer both steps.
- For GitHub, follow [GitHub setup](GITHUB.md) for missing checks and merge requirements. Check the root, `docs/` and `.github/` including template folders for PR templates. If none exist, copy the [PR template](.github/pull_request_template.md) unchanged to the same path.

## Finish

Verify additions with real commands and harmless examples. Repeat the comparison to confirm no changes remain. Omit empty sections from **Added**, **Already working**, **Conflicting**, **Duplicated**, **Potentially unnecessary** and **Requires your action**. Give a next step for blocked items. Mark unverified results explicitly.
