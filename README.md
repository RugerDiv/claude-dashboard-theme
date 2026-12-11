<div align="center">

<img src="assets/theme-preview.png" alt="Claude Dashboard Theme preview" width="100%">

# Claude Dashboard Theme

**Twenty themes. One dashboard. Your look.**

A theme pack for Claude dashboard interfaces with animated backgrounds, readable glass panels, adjustable text, and a settings panel that saves choices on the device.

[![License: MIT](https://img.shields.io/badge/license-MIT-ffffff?style=for-the-badge&labelColor=111111)](LICENSE)
[![Themes](https://img.shields.io/badge/themes-20-8b5cf6?style=for-the-badge&labelColor=111111)](#themes)
[![CSS](https://img.shields.io/badge/css-custom_properties-38bdf8?style=for-the-badge&labelColor=111111)](themes.css)

</div>

## Themes

| | | |
|---|---|---|
| Black hole | Gargantua | Nebula |
| Andromeda | Hyperspace | Synthwave |
| Vaporwave | Aurora | Borealis |
| Deep sea | Magma | Winter |
| Sakura | Fireflies | Matrix |
| Amber terminal | Netrunner | Paper |
| Classic glass | System | |

Every theme includes a matching settings preview and uses the same CSS variables, so adding another theme does not require changing dashboard components.

## Use it

Load the stylesheet after your dashboard's base styles:

```html
<link rel="stylesheet" href="./themes.css">
<script src="./themes.js" defer></script>
```

Render the settings panel in a container:

```js
window.OrchTheme.build(document.querySelector("#theme-settings"));
```

The selected theme is stored locally as `orch-theme`. The pack also includes text-size controls, font choices, backdrop animation controls, and a panel-hiding mode.

## Files

- [`themes.css`](themes.css): theme tokens, layouts, previews, and responsive controls.
- [`themes.js`](themes.js): theme registry, settings UI, and local persistence.

## Host requirements

The dashboard should provide the CSS variables used by the pack, including `--bg`, `--surface`, `--surface-2`, `--text`, `--text-2`, `--line`, `--accent`, `--accent-fill`, `--on-accent`, and `--term-bg`.

The settings UI expects the host's existing `.app`, `.toast`, `.tm`, `.card`, `.sk-btn`, and `.view-head` classes.

## License

Released under the [MIT License](LICENSE).
