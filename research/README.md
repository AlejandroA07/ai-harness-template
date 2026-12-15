# Research and measurements

These notes are for decisions and experiments. Open a note only when its subject is relevant.

- [Migration and local findings, December 2026](migration.md)
- [Mobile access and optional tools](tools.md)
- [Earlier portable setup investigation](2026-12-11-portable-harness.md)
- [Swedish industry research](2026-10-01-swedish-corporate-ai-coding-research.md)
- [Graphify pilot](2026-09-10-graphify-architecture-quality-follow-up.md) and [earlier tooling survey](2026-08-19-graph-and-quality-tooling.md)
- [Historical token samples](token-measurements.json) and [original verification decision](quiet-verification.md)

Historical notes describe the versions reviewed at the time. Old infrastructure links point to the earlier revision.

## Why this kit is small

The [repository census](https://arxiv.org/abs/2610.31715) found a root agent guide in 26.3% of 22,854 projects. [One study](https://arxiv.org/abs/2602.11988) found average cost increases above 20% with generated context. [Another](https://arxiv.org/abs/2601.20404) found lower median runtime and output tokens for 124 PR tasks using existing guides. These studies measured different outcomes. Keep verified requirements and unusual project rules. [Stale instructions](https://arxiv.org/abs/2610.30571) can steer agents away from working code.

[SkillsBench](https://arxiv.org/abs/2602.12670) found gains from focused, curated skills. [SWE-Skills-Bench](https://arxiv.org/abs/2603.15401) found no significant benefit for 92 of 98 public engineering skills in its suite. [OpenAI](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra) and [Anthropic](https://code.claude.com/docs/en/costs) describe the cost of instructions, tool output and discovery. Keep the library available and compare outcomes on real work before expanding the default selection.

## Measure an upgrade

Use fresh chats on the same client, model, reasoning level and project revision. Repeat a prose fix, a failing-test repair and a review with each configuration. Record the initial context, input and output tokens when available, cache use, elapsed time, verification output and whether the same checks passed. Check for additional reviewers and repeated commands. Discard comparisons with missing safety or functional checks. Never upload private transcripts.

Report file sizes separately from session measurements. The July 2026 samples are historical, and the old four-bytes-per-token approximation is unsuitable for billing.
