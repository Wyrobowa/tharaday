---
description: Component authoring conventions for Tharaday — loaded when editing component files
paths:
  - 'src/components/**'
  - 'src/layouts/**'
---

# Component Conventions

## 4-file structure — no extras

```
src/components/ComponentName/
├── ComponentName.tsx          # implementation
├── ComponentName.module.css   # styles
├── ComponentName.stories.tsx  # Storybook stories
├── ComponentName.types.ts     # types/interfaces
└── ComponentName.test.tsx     # tests
```

Do not add extra files inside a component directory.

## CSS tokens — semantic layer only

Components only consume `--ds-*` semantic tokens. Never reach into palette tokens directly:

```css
/* ✅ */
color: var(--ds-text-1);
background: var(--ds-surface-0);

/* ❌ never in components */
color: var(--ds-p-neutral-900);
```

## State visibility — data-state attribute

Use `data-state` to expose JS state for CSS and tests. Never toggle a CSS module class for boolean state:

```tsx
// ✅
<div data-state={isVisible ? 'visible' : 'hidden'} />
```

```css
/* ✅ */
.tooltip[data-state='visible'] {
  opacity: 1;
}
```

```tsx
// ❌ — CSS module class names are scoped; tests would need non-scoped workaround
<div className={isVisible ? styles.visible : ''} />
```

## CSS specificity — double class over !important

When overriding another component's styles, use the double-class specificity trick:

```css
/* ✅ specificity (0,2,0) beats single-class (0,1,0) */
.closeButton.closeButton {
  padding: 0;
}

/* ❌ */
.closeButton {
  padding: 0 !important;
}
```

## Layouts — all slots are ReactNode

All layout slot props (`header`, `sidebar`, `breadcrumbs`, `title`, `description`, etc.) must be typed as `ReactNode`, not `string`. Consumers can always pass a plain string to a ReactNode prop, but not the reverse.

## Hooks — return refs, not DOM manipulation

Custom hooks that manage DOM behaviour return a `ref` to attach to the container:

```ts
// ✅
const ref = useFocusTrap({ isOpen, onClose });
return <div ref={ref}>...</div>;
```
