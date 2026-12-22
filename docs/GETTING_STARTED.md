# Getting Started

The Tharaday design system is a standalone React package built with Vite, Storybook, CSS Modules, and CSS variables.

## Prerequisites

- Node.js 24+
- npm

## Install

```bash
npm install
```

Husky runs on install and sets up a pre-commit hook that runs `npm run lint` and
`npm run format`.

## Run Storybook

```bash
npm run storybook
```

Open http://localhost:6006 to explore components and tokens.

## Build the package

```bash
npm run build
```

The build output is in `dist/`.

## Use the package in an app

If this package is published, install it and import styles once at the app root.

```tsx
import 'tharaday/styles.css';

import { Button } from 'tharaday';

export function Example() {
  return <Button>Click me</Button>;
}
```
