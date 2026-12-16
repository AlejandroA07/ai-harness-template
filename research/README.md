# Research and measurements

Use [the setup prompt](../SETUP-PROMPT.md) for a new project and [migration notes](migration.md) for earlier installations. This page records evidence behind those decisions.

## What earns a place in the kit

- Keep personal preferences that a project cannot reveal, such as brief teaching and publication limits. Put project commands and exceptions in its own guide.
- Add a rule when it changes a decision. Prefer an executable check for repeated failures. Remove stale instructions when the behavior changes.
- Start with debugging, review and security. Add a skill when a real task shows where it helps.

The [repository survey](https://arxiv.org/abs/2610.31715) documents widespread project guides. Results vary. [Generated context](https://arxiv.org/abs/2602.11988) increased costs in one study, while [existing guides](https://arxiv.org/abs/2601.20404) reduced median runtime and output tokens in another. [Stale rules](https://arxiv.org/abs/2610.30571) can steer agents toward outdated conventions.

[SkillsBench](https://arxiv.org/abs/2602.12670) found benefits from focused skills. [SWE-Skills-Bench](https://arxiv.org/abs/2603.15401) found little benefit for most public skills tested. See also [OpenAI’s prompting guidance](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra) and [Anthropic’s cost guide](https://code.claude.com/docs/en/costs).

## What we measured

Claude Code 2.1.220, Opus 5, July 31, 2026. These are rounded context readings from the harness session.

| Context tokens | Before trimming optional tools | After |
| --- | ---: | ---: |
| System tools | 11,200 | 6,100 |
| Total context | 30,100 | 25,100 |

A separate reading attributed 12,600 tokens to 156 custom agents. No follow-up reading was recorded for their removal. The [December comparison](migration.md#local-comparison-december-15-2026) counts selected instruction text only.

To compare setups, start fresh chats on the same client, model, reasoning level and project revision. Repeat a prose fix, a failing-test repair and a review. Record initial context, input and output tokens, cache use, elapsed time and repeated commands. Compare results only when the same functional and safety checks pass. Keep transcripts private.

Report file sizes and command output separately from session usage. Neither establishes the cost of finishing a task.

## Optional tools

| Tool | When to reconsider |
| --- | --- |
| [Graphify](https://pypi.org/project/graphifyy/) | Repeated questions across unfamiliar modules. Compare a local code-only graph with targeted search before enabling hooks or watchers. |
| Archify | A diagram would help resolve a specific design question. |
| [RTK](https://github.com/rtk-ai/rtk/blob/develop/docs/guide/resources/savings-explained.md) | Command output still dominates context after quiet verification. Measure the whole task. |
| [Hermes](https://hermesagent.com/docs/user-guide/sessions) | Scheduled work across messaging platforms would justify a separate assistant. Importing a chat starts a separate session. |

### Graphify pilot, September 10, 2026

Graphify 0.9.56 indexed 45 code files from the earlier kit in about four seconds after installation. It found 273 nodes, 416 relationships and 19 groups. Extraction reported zero model tokens.

The index missed the Markdown guides and skills. One broad query returned 144 nodes, of which only 36 fit the output budget. The tool’s estimated sixfold reduction was never measured in a coding session.

The [maintainers’ benchmark](https://github.com/orgs/Graphify-Labs/discussions/1328) improved fact coverage from 70.8% to 82% while using 30% more tokens than targeted search. An [independent comparison](https://fwornle.github.io/coding/benchmarks/coding-v1/) also found higher retrieval costs in its setup.

## Continue local work from a phone

Pair devices yourself. Keep the computer awake, online and running the session. Retain approval prompts. Availability depends on the client, account and workspace.

- [Codex](https://learn.chatgpt.com/docs/remote-connections) — In ChatGPT desktop, open Settings → Connections → Control this Mac or PC. Scan the pairing code with a trusted phone. Open Codex or Remote in ChatGPT mobile with the same account and workspace.
- [Claude Code](https://code.claude.com/docs/en/remote-control) — Enter `/rc` in the local session and open it in Claude mobile with the same account and organization. Anthropic stores the synchronized transcript, including tool activity.

## Original reports

These links open the December 2026 snapshot. Earlier setup instructions are historical.

- [macOS skill links](https://github.com/AlejandroA07/ai-harness-template/blob/40506e52a7c9f7a081dce8e42cf79f412c5b2d70/research/2026-08-17-macos-skill-link-paths.md)
- [Graph tools and C# architecture viewer brief](https://github.com/AlejandroA07/ai-harness-template/blob/40506e52a7c9f7a081dce8e42cf79f412c5b2d70/research/2026-08-19-graph-and-quality-tooling.md)
- [Graphify pilot and quality tooling](https://github.com/AlejandroA07/ai-harness-template/blob/40506e52a7c9f7a081dce8e42cf79f412c5b2d70/research/2026-09-10-graphify-architecture-quality-follow-up.md)
- [Swedish companies and the twelve-week learning roadmap](https://github.com/AlejandroA07/ai-harness-template/blob/40506e52a7c9f7a081dce8e42cf79f412c5b2d70/research/2026-10-01-swedish-corporate-ai-coding-research.md)
- [Portable harness investigation](https://github.com/AlejandroA07/ai-harness-template/blob/40506e52a7c9f7a081dce8e42cf79f412c5b2d70/research/2026-12-11-portable-harness.md)
- [Original quiet verification decision](https://github.com/AlejandroA07/ai-harness-template/blob/40506e52a7c9f7a081dce8e42cf79f412c5b2d70/research/quiet-verification.md)
- [Claude context samples](https://github.com/AlejandroA07/ai-harness-template/blob/40506e52a7c9f7a081dce8e42cf79f412c5b2d70/research/token-measurements.json)
- [Tools and mobile access](https://github.com/AlejandroA07/ai-harness-template/blob/40506e52a7c9f7a081dce8e42cf79f412c5b2d70/research/tools.md)
