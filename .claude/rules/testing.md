---
description: Testing conventions for Tharaday — loaded when editing test files
paths:
  - 'src/**/*.test.tsx'
  - 'src/**/*.test.ts'
  - 'src/**/*.browser.test.ts'
  - 'src/**/*.browser.test.tsx'
---

# Testing Conventions

## Queries — always role-based

```ts
// ✅
screen.getByRole('button', { name: 'Save' });
screen.getByLabelText('Email');
screen.getByRole('dialog');

// ❌ never
screen.getByTestId('submit-btn');
container.querySelector('.btn');
```

## Callbacks — always vi.fn()

```ts
// ✅
render(<Modal onClose={vi.fn()} isOpen />)

// ❌ never
render(<Modal onClose={() => {}} isOpen />)
```

## State visibility — data-state attribute, not CSS class

```ts
// ✅
expect(tooltip).toHaveAttribute('data-state', 'visible');
expect(tooltip).toHaveAttribute('data-state', 'hidden');

// ❌ never — CSS module class names are scoped in production
expect(tooltip).toHaveClass('visible');
```

## ARIA contracts to always test

- `aria-labelledby` / `aria-describedby` — verify the id actually points to an element with the right text
- `aria-busy`, `aria-invalid`, `aria-expanded`, `aria-modal` — assert both present and absent states
- Keyboard: Escape, Tab, Shift+Tab — always test for interactive components

## Hooks — use a minimal wrapper component, not renderHook

```tsx
const TestComponent = ({ onClose, enabled }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, onClose, enabled);
  return <div ref={ref} data-testid="inside" />;
};
```

## requestAnimationFrame in hook tests

Mock synchronously so focus effects fire immediately:

```ts
beforeEach(() => {
  vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
    cb(0);
    return 0;
  });
});
afterEach(() => vi.restoreAllMocks());
```

## Test projects

| Project             | Environment   | Matches                     |
| ------------------- | ------------- | --------------------------- |
| `unit`              | jsdom         | `*.test.{ts,tsx}`           |
| `browser`           | real Chromium | `*.browser.test.{ts,tsx}`   |
| `storybook-<theme>` | real Chromium | story files, once per theme |

Use the `browser` project for anything that requires CSS resolution (token tests, computed styles).
