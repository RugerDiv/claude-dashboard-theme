# Contributing

## Before editing

Read the theme contract in [README.md](README.md). Every theme must use the same CSS variable names and the same theme ID in JavaScript and CSS.

## Add a theme

1. Add an entry to `THEMES` in `themes.js`.
2. Add an `html[data-theme="id"]` block in `themes.css`.
3. Add a `.th-prev[data-th="id"]` preview rule.
4. Verify the theme against a dashboard that supplies the host variables.
5. Check desktop and mobile layouts.
6. Check keyboard navigation and reduced-transparency behavior.

## Keep changes focused

- Do not add runtime dependencies.
- Do not add remote fonts or network requests.
- Do not change the local-storage keys without a migration path.
- Do not use a theme ID that differs between JavaScript and CSS.
- Preserve the existing public API in `themes.js`.

## Review checklist

- The theme has a unique, lowercase ID.
- The settings preview renders.
- Text and controls retain sufficient contrast.
- The theme remains readable when backdrop animation is disabled.
- The theme works with every text-size setting.
- The theme does not hide or obscure dashboard controls.
- The README and theme gallery are updated.

## Submit changes

1. Fork the repository.
2. Create a focused branch.
3. Commit the change with a clear message.
4. Open a pull request that describes the visual change and the test performed.
