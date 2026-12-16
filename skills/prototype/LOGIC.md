# Logic prototype

Build one self-contained HTML file that opens locally without installation, a build or a server. State the question at the top in the user's language.

## Make the behavior visible

- Separate the rules from the page. Represent the starting state, possible actions and their outcomes with simple data and functions.
- Show the relevant state as labeled values. After each action, highlight what changed or explain why the action was rejected. Keep invalid actions from corrupting state.
- Give users controls to try actions in different orders and reset to a known starting point.
- For sequences that are hard to discover, add short, repeatable walkthroughs. Start each from a known state and use the same actions as free exploration.

## Check the answer

Open the file and exercise the main scenario. Try a relevant edge case or invalid sequence. Verify the resulting state and reset. If browser access is unavailable, exercise the rules separately and say what remains unverified.

Share the file path and the shortest sequence that demonstrates the finding. Distinguish assumptions in the demo from behavior verified in the real application.
