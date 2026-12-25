# Tharaday

Personal design system published to npm (`tharaday`). ~43 components, 6 themes, 3-layer CSS token architecture.

## Commands

| Task         | Command                                       |
| ------------ | --------------------------------------------- |
| Unit tests   | `npm run test:unit`                           |
| All tests    | `npm test`                                    |
| Lint         | `npm run lint` / `npm run lint:fix`           |
| Format check | `npm run format` / `npm run format:fix`       |
| Type check   | `npm run typecheck`                           |
| Build        | `npm run build`                               |
| Storybook    | `npm run storybook`                           |
| Release      | `npm run release:patch` / `:minor` / `:major` |

## Commit & Push Workflow

Pre-commit (Husky): `lint` + `format`
Pre-push (Husky): `typecheck` + `test`

**Before committing: always run all four manually first, fix any issues, then commit.**

## Component Structure

Every component lives in its own directory with exactly these files:

```
src/components/ComponentName/
├── ComponentName.tsx          # implementation
├── ComponentName.module.css   # scoped styles (CSS modules)
├── ComponentName.stories.tsx  # Storybook stories
├── ComponentName.types.ts     # TypeScript types/interfaces
└── ComponentName.test.tsx     # Vitest + RTL unit tests
```

Do not add extra files to a component directory.

## Token Architecture

Three layers — never skip a layer:

```
src/styles/palette.css           --ds-p-*    raw hex values (e.g. --ds-p-neutral-900)
src/styles/themes/{name}.css     --ds-*      semantic tokens (e.g. --ds-surface-0, --ds-text-1)
```

**Components only consume `--ds-*` semantic tokens. Never use `--ds-p-*` palette tokens in component CSS.**

Theme switching uses a `[data-theme='dark']` attribute selector. Six themes: `light`, `dark`, `retro-light`, `retro-dark`, `sanzo-152-light`, `sanzo-152-dark`.

## Testing Conventions

- Stack: Vitest + RTL + `@testing-library/user-event`
- **Role-based queries only**: `getByRole`, `getByLabelText` — never `getByTestId` or class selectors
- **`vi.fn()` for all callbacks** — never `() => {}`
- **No snapshot tests**
- **No CSS module class assertions** — surface state via `data-state` attribute instead (e.g. `data-state="visible|hidden"`)
- Always test keyboard interactions (Escape, Tab, Shift+Tab) and ARIA attributes

Test projects in vitest config:

- `unit` — jsdom, matches `*.test.{ts,tsx}`
- `browser` — real Chromium via Playwright, matches `*.browser.test.{ts,tsx}` (CSS token resolution)
- `storybook-<theme>` — real Chromium via Playwright, story files, once per theme; accessibility violations fail

## Code Style

ESLint rules beyond recommended:

- `curly: 'all'` — braces required for all control flow
- `padding-line-between-statements` — blank line required before every `return`

Prettier: `singleQuote`, `trailingComma: 'es5'`, `printWidth: 100`, `semi: true`
