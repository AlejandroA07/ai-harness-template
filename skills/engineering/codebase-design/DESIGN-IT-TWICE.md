# Design It Twice

Use this when the user wants alternative interfaces for a chosen module. The first plausible design is rarely the only useful one.

## 1. Frame the problem

State:

- the constraints every design must satisfy;
- the callers and behaviors the interface must support;
- the dependencies and their category from [DEEPENING.md](DEEPENING.md);
- the project vocabulary and existing decisions that must remain intact.

## 2. Produce alternatives

By default, the current agent produces two or three genuinely different designs. Use parallel agents only when the user explicitly requests them.

Give each design a distinct priority, such as:

- the smallest interface with the most hidden complexity;
- the simplest experience for the common caller;
- greater flexibility for known variations;
- a ports-and-adapters shape when a real cross-seam dependency exists.

For each design provide:

1. the interface, including invariants, ordering, and error modes;
2. a short caller example;
3. what the implementation hides;
4. dependency and adapter choices;
5. the main trade-offs.

## 3. Compare and recommend

Compare the designs by **depth**, **locality**, **seam placement**, and caller complexity. Recommend the strongest design and explain why. Propose a hybrid only when it is more coherent than either original design.
