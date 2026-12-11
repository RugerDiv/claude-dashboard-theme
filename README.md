# Claude Dashboard Theme

A theme pack for Claude dashboard interfaces with 20 selectable themes, text sizing, font choices, and a panel-hiding mode.

## Included themes

- Black hole
- Gargantua
- Nebula
- Andromeda
- Hyperspace
- Synthwave
- Vaporwave
- Aurora
- Borealis
- Deep sea
- Magma
- Winter
- Sakura
- Fireflies
- Matrix
- Amber terminal
- Netrunner
- Paper
- Classic glass
- System

## Files

- `themes.css` contains the visual tokens and theme previews.
- `themes.js` registers the themes and provides the settings UI.

## Use

Load `themes.css` after your dashboard's base CSS:

```html
<link rel="stylesheet" href="./themes.css">
<script src="./themes.js" defer></script>
```

The script exposes `window.OrchTheme`. Call `OrchTheme.build(host)` with a container element to render the settings panel.

```js
OrchTheme.build(document.querySelector("#theme-settings"));
```

The selected theme is saved in `localStorage` under `orch-theme`.

## Requirements

The host interface should define the CSS variables used by the theme pack, including:

- `--bg`
- `--surface`
- `--surface-2`
- `--text`
- `--text-2`
- `--line`
- `--accent`
- `--accent-fill`
- `--on-accent`
- `--term-bg`

The theme pack also expects the host dashboard to provide the `.app`, `.toast`, `.tm`, `.card`, `.sk-btn`, and `.view-head` component classes.

## License

MIT
