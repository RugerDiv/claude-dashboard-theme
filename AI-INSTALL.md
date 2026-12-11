# AI installation guide

Use this guide when asking Claude, Copilot, Gemini, Codex, Cursor, or another coding agent to integrate this theme pack.

## Paste this prompt

```text
Install the Claude Dashboard Theme from:
https://github.com/RugerDiv/claude-dashboard-theme

Do the following:

1. Inspect this repository and identify the dashboard's existing CSS entry point,
   JavaScript entry point, and static asset directory.
2. Copy themes.css and themes.js into the dashboard's static asset directory.
3. Load themes.css after the dashboard's base stylesheet.
4. Load themes.js with defer.
5. Add a theme-settings container to the settings view.
6. Initialize it with:
   window.OrchTheme.build(document.querySelector("#theme-settings"));
7. Preserve the host's existing CSS variables and component classes.
8. Do not replace the dashboard layout or add remote fonts or network dependencies.
9. Verify that the theme selector renders, theme changes apply, settings persist
   after reload, and the page still works at mobile widths.
10. Report every file changed and the exact command used to verify the integration.

Do not claim support for the official Claude desktop app or Claude Code terminal
unless the target application actually exposes the required dashboard integration
points.
```

## Required host contract

The AI should preserve these CSS variables:

- `--bg`
- `--surface`
- `--surface-2`
- `--surface-solid`
- `--surface-2-solid`
- `--text`
- `--text-2`
- `--line`
- `--accent`
- `--accent-fill`
- `--on-accent`
- `--term-bg`

The settings UI also relies on `.app`, `.toast`, `.tm`, `.card`, `.sk-btn`, and `.view-head`.

## Verification checklist

The integration is complete only when:

- `themes.css` and `themes.js` load without browser errors.
- The settings panel contains all 20 themes.
- Selecting a theme updates the `<html data-theme>` attribute.
- Reloading preserves the selected theme.
- Text-size and font controls work.
- Reduced-transparency mode remains readable.
- The settings panel works at mobile and desktop widths.
- No external fonts, CDN requests, or runtime packages are introduced.

## If the host does not match

Do not silently overwrite the host. Ask the agent to:

1. Map the host's existing design tokens to the required variables.
2. Add a compatibility layer in the host stylesheet.
3. Adapt only the settings UI selectors that differ.
4. Keep `themes.css` and `themes.js` unchanged where possible.
