---
name: grilling
description: Stress-test a substantial decision by asking focused questions.
---

Interview the user until every material decision is settled. Map the subject as a **decision tree**: each decision branches into the decisions that depend on it.

Work in rounds. The **frontier** is every decision whose prerequisites are settled. Ask the independent frontier questions together, number them, and recommend an answer for each. Wait for the user's answers before continuing. Defer any question whose relevance or answer depends on an open question.

Use plain formatting:

```
Q1. <question title>
<question, with choices when useful>

Recommendation: <answer and brief reason>
```

Look up facts available from the environment; ask the user only for judgments and missing information they uniquely hold. Treat trivial, reversible choices as defaults instead of questions.

Rebuild the tree when an answer changes the goal. Finish when no material decision remains unresolved, then summarize the decisions and ask the user to confirm the shared understanding before acting on it.
