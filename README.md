<div align="center">

<img src="assets/theme-preview.png" alt="Twenty Claude dashboard themes displayed in a clean dark interface" width="100%">

# Claude Dashboard Theme

**A complete theme pack for Claude dashboard interfaces.**

Twenty selectable themes, saved appearance settings, readable glass panels, adjustable text, local fonts, reduced-motion support, and a panel-hiding mode.

[![License: MIT](https://img.shields.io/badge/license-MIT-ffffff?style=for-the-badge&labelColor=111111)](LICENSE)
[![Themes](https://img.shields.io/badge/themes-20-8b5cf6?style=for-the-badge&labelColor=111111)](#theme-gallery)
[![CSS](https://img.shields.io/badge/css-custom_properties-38bdf8?style=for-the-badge&labelColor=111111)](themes.css)
[![JavaScript](https://img.shields.io/badge/javascript-vanilla-F7DF1E?style=for-the-badge&labelColor=111111)](themes.js)

[Install](#install) · [Theme gallery](#theme-gallery) · [Configuration](#configuration) · [AI installation](AI-INSTALL.md) · [Troubleshooting](#troubleshooting)

</div>

## What this is

Claude Dashboard Theme is a browser theme layer for custom Claude dashboard and agent interfaces. It does not replace Claude Code, change Claude's model, or add a theme option to the official Claude desktop app.

The package adds a theme registry and settings UI to an existing dashboard that exposes the expected CSS variables and component classes.

## Features

- 20 complete visual themes
- Light and dark options
- Animated and static background modes
- Full and reduced-detail rendering
- Small, default, large, and extra-large text
- System, serif, rounded, humanist, and monospace font choices
- Automatic panel hiding
- Persistent settings through `localStorage`
- Keyboard-accessible settings controls
- Reduced-transparency support
- No runtime dependencies
- No remote fonts or network requests

## Theme gallery

| Theme | Style |
|---|---|
| Black hole | Ember orange around a near-black event horizon |
| Gargantua | Ice blue orbital glow |
| Nebula | Violet and gold galaxy |
| Andromeda | Pale blue and pink galaxy |
| Hyperspace | Electric blue stars in motion |
| Synthwave | Magenta and cyan neon grid |
| Vaporwave | Pastel sunset and teal grid |
| Aurora | Green and violet northern lights |
| Borealis | Rose and violet northern lights |
| Deep sea | Blue light beneath dark water |
| Magma | Orange molten rock |
| Winter | Blue night with falling snow |
| Sakura | Pink petals beneath a pale moon |
| Fireflies | Green fireflies in a dark forest |
| Matrix | Green phosphor terminal |
| Amber terminal | Orange phosphor terminal |
| Netrunner | Blue phosphor terminal |
| Paper | Warm light theme |
| Lunar | Cool silver light across a deep indigo night |
| Classic glass | Original glass appearance |

## Install

Choose the method that matches your setup.

### Option 1: Clone the repository

```bash
git clone https://github.com/RugerDiv/claude-dashboard-theme.git
cd claude-dashboard-theme
```

Copy `themes.css` and `themes.js` into your dashboard's static assets directory.

### Option 2: Download a release archive

Download the repository ZIP from GitHub, extract it, and copy:

- `themes.css`
- `themes.js`

into your dashboard.

### Option 3: Install from a prompt

Give an AI coding assistant the repository URL and ask it to integrate the package. A ready-to-paste prompt and the exact integration requirements are in [AI-INSTALL.md](AI-INSTALL.md).

## Integrate with a dashboard

Load the stylesheet after the dashboard's base CSS and load the script with `defer`:

```html
<link rel="stylesheet" href="/assets/themes.css">
<script src="/assets/themes.js" defer></script>
```

Add a container for the settings UI:

```html
<div id="theme-settings"></div>
```

Initialize it after the page has loaded:

```js
window.OrchTheme.build(document.querySelector("#theme-settings"));
```

The script applies the saved theme to the `<html>` element immediately, before the page finishes rendering.

## Host requirements

The theme pack changes the host's existing CSS variables. It does not include the dashboard layout or the base component styles.

The host should define these variables:

```css
:root {
  --bg: #050304;
  --surface: rgba(16, 10, 7, 0.66);
  --surface-2: rgba(28, 18, 12, 0.66);
  --surface-solid: #120b08;
  --surface-2-solid: #1a110c;
  --text: #f6efe8;
  --text-2: #bcae9f;
  --line: rgba(255, 200, 150, 0.16);
  --accent: #ffa940;
  --accent-fill: #ffa940;
  --on-accent: #1a0f05;
  --term-bg: #060403;
}
```

The settings UI also expects these host classes:

- `.app`
- `.toast`
- `.tm`
- `.card`
- `.sk-btn`
- `.view-head`

If your dashboard does not use these classes, use the theme CSS variables directly or adapt the settings UI in `themes.js`.

## Configuration

The settings UI exposes:

| Setting | Options |
|---|---|
| Theme | 20 themes |
| Backdrop animation | On or off |
| Detail | Full or light |
| Panel hiding | Manual or automatic |
| Eye button | Visible or hidden |
| Text size | Small, default, large, extra large |
| Font | System, serif, rounded, humanist, monospace |

Settings are saved on the current browser and origin.

| Local storage key | Purpose |
|---|---|
| `orch-theme` | Selected theme |
| `orch-fx` | Backdrop animation |
| `orch-quality` | Rendering detail |
| `orch-fs` | Text size |
| `orch-ff` | Font family |
| `orch-autohide` | Automatic panel hiding |
| `orch-fab` | Eye button visibility |
| `orch-autocompact` | Auto-compact threshold |

You can set a theme programmatically:

```js
window.OrchTheme.set("nebula");
window.OrchTheme.setSize("l");
window.OrchTheme.setFont("mono");
window.OrchTheme.setFx(false);
```

## Programmatic API

| Method | Purpose |
|---|---|
| `OrchTheme.get()` | Return the active theme ID |
| `OrchTheme.set(id)` | Apply a theme |
| `OrchTheme.fx()` | Return whether animation is enabled |
| `OrchTheme.setFx(enabled)` | Enable or disable animation |
| `OrchTheme.size()` | Return the text-size ID |
| `OrchTheme.setSize(id)` | Set text size |
| `OrchTheme.font()` | Return the font ID |
| `OrchTheme.setFont(id)` | Set the font |
| `OrchTheme.hide()` | Hide dashboard panels |
| `OrchTheme.show()` | Show dashboard panels |
| `OrchTheme.hidden()` | Return panel visibility state |
| `OrchTheme.build(element)` | Render the settings UI |

The `OrchTheme` object is available after `themes.js` loads.

## Adding a theme

1. Add a theme entry to `THEMES` in `themes.js`.
2. Add its CSS token block to `themes.css`.
3. Add a preview rule using `.th-prev[data-th="theme-id"]`.
4. Test the theme in both normal and reduced-transparency modes.

Keep the theme ID lowercase and use the same ID in JavaScript and CSS.

## Troubleshooting

### Nothing changes

Confirm that `themes.css` is loaded after the dashboard's base stylesheet and that `themes.js` loads without errors.

### The settings panel is empty

Call `OrchTheme.build(...)` after `themes.js` has loaded and pass a real container element.

### A theme looks incomplete

The package expects the host dashboard to define the base variables and component classes listed above.

### Settings do not persist

The browser may block `localStorage` in private browsing, sandboxed frames, or restrictive CSP environments.

### The theme is not available in Claude Code

This repository targets custom Claude dashboard interfaces. It does not modify the official Claude Code terminal theme or the Claude desktop application.

## Project files

```text
claude-dashboard-theme/
├── assets/
│   └── theme-preview.png
├── AI-INSTALL.md
├── CONTRIBUTING.md
├── LICENSE
├── README.md
├── SECURITY.md
├── themes.css
└── themes.js
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Contributions should preserve the existing CSS variable contract and avoid external runtime dependencies.

## Security

See [SECURITY.md](SECURITY.md). The package uses local browser storage and does not send theme data to a server.

## License

Released under the [MIT License](LICENSE).

## Maintainer

[Ruger Flores](https://github.com/RugerDiv) maintains this project.

## Keywords

Claude dashboard theme, Claude UI theme, Claude Code dashboard, custom dashboard themes, dark mode CSS, glassmorphism dashboard, JavaScript theme switcher, CSS custom properties, browser theme pack, accessible UI theme.
