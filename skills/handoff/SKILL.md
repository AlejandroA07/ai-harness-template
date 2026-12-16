---
name: handoff
description: Prepare a handoff for another conversation or agent on request.
argument-hint: "What will the next session be used for?"
disable-model-invocation: true
---

Return copyable Markdown in chat. Aim for 300 words or fewer. Tailor it to the next task and focus on unfinished work.

- Start with date, time and zone. Ask the next agent to recheck relevant Git and issue state.
- Give the objective, current state, key decisions and constraints.
- Summarize completed work, checks and results. Flag unverified areas.
- List outstanding work, blockers and the next action.

Link existing artifacts instead of copying them. Omit secrets and personal data.

Save a file only on request. Default to a unique private file in the OS temporary directory outside the project. Return its path.
