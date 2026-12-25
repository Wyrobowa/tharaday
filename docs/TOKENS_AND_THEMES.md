# Tokens and Themes

The Tharaday design system is built on CSS variables.

## Core tokens

Edit `src/styles/tokens.css` to adjust the base scales:

- Color palette
- Spacing
- Typography
- Radii
- Shadows

## Semantic tokens

Edit `src/styles/semantic.css` to map the base scales to semantic usage:

- Surface/background levels
- Text and icon colors
- Border and focus rings. `--ds-border-control` draws the edges of fields and controls and needs at least 3:1 contrast with the surface behind it
- Intent (success, warning, danger)

## Themes

Theme values live in `src/styles/themes/`:

- `light.css`
- `dark.css`
- `retro-light.css`
- `retro-dark.css`
- `sanzo-152-light.css`
- `sanzo-152-dark.css`

`src/styles/themes.browser.test.ts` checks that each theme's colors meet WCAG AA contrast; add new themes to its list.

You can add more themes and swap them by setting a `data-theme` attribute.

```html
<body data-theme="retro-dark"></body>
```

## How styles are assembled

`src/styles/ds.css` imports tokens, semantic mappings, and themes. That file is the one exported as `styles.css` by the package.
