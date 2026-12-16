# UI prototype

Start with the decision the user needs to make. Show one design for a specific idea. For a comparison, build the fewest genuinely different options that answer the question. Vary layout, information hierarchy or the main interaction. Respect any requested count.

## Build the preview

- Reuse the project's components, styling and realistic content density. Compare options with the same synthetic data and starting state.
- Prefer a local preview in the existing page context. Preserve authentication and normal rendering. If no page fits, use an isolated preview following project conventions.
- Exclude the entire experiment from production, including routes, variants and controls. A query parameter alone cannot enforce this. Keep writes simulated.
- For multiple options, add a compact floating switcher with a clear label and accessible previous and next controls. Support keyboard use without stealing keys from other controls. Keep the selection on reload when practical.

## Check and share

Open the preview. Check the main interaction, narrow and wide layouts, and switching where applicable. Verify the normal page still works and the demo stays out of production. Report any gaps.

Share the local URL and one launch command if needed. Explain the trade-off between options briefly. Keep any selected design separate from production work until authorized.
