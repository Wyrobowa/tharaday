<p align="center">
  <img src="https://raw.githubusercontent.com/Wyrobowa/tharaday/main/.storybook/public/tharaday-logo.svg" alt="Tharaday" width="260" />
</p>

<p align="center">
  A React design system: 43 components, CSS design tokens and six themes.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/tharaday"><img src="https://img.shields.io/npm/v/tharaday?color=637ab3" alt="npm version" /></a>
  <a href="https://github.com/Wyrobowa/tharaday/actions/workflows/main.yml"><img src="https://github.com/Wyrobowa/tharaday/actions/workflows/main.yml/badge.svg" alt="CI" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/npm/l/tharaday?color=637ab3" alt="MIT license" /></a>
</p>

<p align="center">
  <a href="https://wyrobowa.github.io/tharaday/"><strong>Browse the components in Storybook →</strong></a>
</p>

## Install

```bash
npm install tharaday
```

Works with React 18 and 19.

## Use

Import the styles once at your app root, then use the components.

```tsx
import 'tharaday/styles.css';

import { Button } from 'tharaday';

export function Example() {
  return <Button>Click me</Button>;
}
```

## Themes

Six themes ship in `styles.css`: `light` (default), `dark`, `retro-light`, `retro-dark`,
`sanzo-152-light` and `sanzo-152-dark`. Switch with the `data-theme` attribute on the root element:

```html
<html data-theme="dark"></html>
```

## What's inside

| Group             | Components                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Inputs            | Button, Input, Textarea, Select, Checkbox, RadioButton, Switch, Slider, DatePicker, SegmentedControl, Rating, FileUpload |
| Navigation        | Header, NavBar, Breadcrumbs, Tabs, Pagination, Stepper, Tree, Link                                                       |
| Feedback          | Notification, Toast, Loader, ProgressBar, Skeleton, EmptyState                                                           |
| Overlays          | Modal, Drawer, Popover, Dropdown, Menu, Tooltip                                                                          |
| Content & display | Accordion, Avatar, Badge, Box, Card, Divider, List, Table, Tag, Text, Timeline                                           |

Plus a set of icons (`CloseIcon`, `SearchIcon`, …) and four page layouts: `AppLayout`, `AuthLayout`, `DashboardLayout` and `SettingsLayout`.

## Design tokens

Styles are built from three layers of CSS custom properties:

1. **Palette** (`--ds-p-*`): raw colour values.
2. **Core tokens**: typography, spacing, radii and other scales.
3. **Semantic tokens** (`--ds-*`): what components use, such as `--ds-surface-0` or
   `--ds-text-1`. Each theme maps these to palette values.

Override semantic tokens to restyle every component at once. See
[Tokens and themes](docs/TOKENS_AND_THEMES.md) and [Customization](docs/CUSTOMIZATION.md).

## Development

Requires Node.js 24+.

```bash
npm install
npm run storybook   # http://localhost:6006
```

| Task                | Command                                       |
| ------------------- | --------------------------------------------- |
| Tests (all)         | `npm test`                                    |
| Unit tests          | `npm run test:unit`                           |
| Lint / format       | `npm run lint` / `npm run format`             |
| Type check          | `npm run typecheck`                           |
| Build the package   | `npm run build`                               |
| Build the Storybook | `npm run build-storybook`                     |
| Release             | `npm run release:patch` / `:minor` / `:major` |

Husky runs lint and format before each commit, and type check plus tests before each push.

Each component lives in `src/components/<Name>/` with its implementation, CSS module, stories,
types and tests. More in [Getting started](docs/GETTING_STARTED.md) and
[Publishing](docs/PUBLISHING.md).

## Why the name Tharaday?

Tharaday blends the names of my two Thai (old-type Siamese) cats: Thales (after Thales of
Miletus) and Faraday (after Michael Faraday). The name nods to curiosity and experimentation,
which is how this design system evolves. 🐈🐈

<table>
  <tr>
    <td align="center"><img src="docs/assets/thales.png" alt="Thales, Thai cat (girl)" width="300" /><br />Thales</td>
    <td align="center"><img src="docs/assets/faraday.png" alt="Faraday, Thai cat (boy)" width="300" /><br />Faraday</td>
  </tr>
</table>

## License

[MIT](LICENSE)
