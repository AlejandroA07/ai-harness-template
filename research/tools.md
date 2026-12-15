# Tools and phone access

Checked December 2026. Availability varies by account, device and workspace.

## Continue local work from a phone

- [Codex](https://learn.chatgpt.com/docs/remote-connections) — In ChatGPT desktop, open Settings → Connections → Control this Mac or PC. Set up a connection and scan the QR code with a trusted phone on the same account and workspace. Open Codex or Remote in ChatGPT mobile and select the connected host and conversation.
- [Claude Code](https://code.claude.com/docs/en/remote-control) — Run `/rc` in the local Code tab or terminal session. Open the session in Claude mobile with the same account and organization. Requires an eligible subscription. Anthropic stores the transcript, including tool activity, to synchronize devices.

Keep the host awake, online and running the session. Retain approval prompts. Pairing is an owner action and is outside baseline setup.

## Optional experiments

| Tool | When to try it |
| --- | --- |
| [Graphify](https://pypi.org/project/graphifyy/) | Repeated questions across unfamiliar modules. Start with a local code-only graph, excluded from Git. Compare with targeted search on the same tasks before enabling any watchers or automatic hooks. |
| Archify | A diagram will help decide a concrete design question. |
| [RTK](https://github.com/rtk-ai/rtk/blob/develop/docs/guide/resources/savings-explained.md) | Verbose terminal output remains expensive after quiet verification. Measure task cost separately from output bytes filtered. |
| [Hermes](https://hermesagent.com/docs/user-guide/sessions) | A separate assistant for scheduled work across messaging platforms. Importing a chat starts a separate Hermes session. |

Graphify's [project benchmark](https://github.com/orgs/Graphify-Labs/discussions/1328) improved fact coverage from 70.8% to 82% while using 1.3 times the tokens of targeted search. An [independent study](https://fwornle.github.io/coding/benchmarks/coding-v1/) also observed higher retrieval costs. Neither result predicts the cost of finishing a patch here.
