# Offline architecture report

Create one standalone HTML file only when requested. Use the specified destination or a unique file in a private temporary directory outside the repository. Avoid overwriting files or following symlinks.

## Layout

- Lead with scope and the top recommendation. Link to its finding using an internal anchor. If there are no findings, state what was checked and any limitations.
- Use one article per ranked finding. Show the affected files, evidence, impact, proposed change, estimated effort and relevant trade-offs. Distinguish observed behavior from proposals. Note conflicts with current decisions.
- Add a diagram only when it clarifies a dependency, duplicated rule or flow. Show current and proposed structures side by side, stacked on narrow screens. Use labeled HTML boxes or inline SVG with a text explanation.
- Use semantic headings, readable system fonts, strong contrast and short labels. Convey priority in words as well as color.

## Offline check

Use inline CSS. Exclude scripts, remote assets, external fonts and network requests. Escape repository text as plain text in HTML and SVG. Use generated IDs for anchors. Omit sensitive data.

Verify the file works offline, internal links resolve and labels fit at narrow and wide widths. Check it privately when possible and disclose any unverified layout. Return a local link and the top recommendation. Open it for the user only on request.
