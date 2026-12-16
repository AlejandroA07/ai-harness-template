---
name: writing-for-agents
description: Write or trim agent instructions, skills and their reference guides.
---

# Writing for agents

Identify the decision or behavior the guidance should change. Check existing instructions, references and automated checks first. Keep one authoritative rule. Flag contradictions and preserve project constraints, safety checks and user edits.

## Put guidance where it belongs

- Keep personal preferences portable. Limit this kit's personal block to 1,500 UTF-8 bytes.
- Keep project `AGENTS.md` within 80 lines. Include real commands, local constraints and links to deeper guidance. Omit routine advice, project status and details easily found in code.
- Prefer deterministic checks for enforceable limits. Reference the check and explain how to respond to failure.
- Keep optional workflows in the library. Let the kit's `SETUP-PROMPT.md` define which skills are installed. Avoid chains of skills.

## Write for the task

- Give each skill a matching directory and `name`, plus one short `description` stating when to use it. Keep shared Markdown client-neutral. When explicit invocation is required, verify the client's supported settings. A sentence inside a skill cannot control discovery.
- Put common steps inline. Link specialized material where the choice arises and state when to read it. Split files only when readers can skip substantial content.
- Use direct verbs and familiar terms. Give observable completion criteria and only the exceptions that affect decisions. Keep explicit safety limits. Cut repeated examples, explanations and instructions that add no behavior.

## Check the edit

Measure lines and bytes. Check links and callers. Try a relevant case and one where the guidance should stay inactive. Exercise denied paths when protections change. Follow project verification rules.
