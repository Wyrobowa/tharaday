import './ds.css';

/**
 * Resolves a CSS custom property to its final computed color by applying it
 * as a background-color on a temporary element in the current theme context.
 */
function resolveColorToken(token: string): string {
  const el = document.createElement('div');
  el.style.backgroundColor = `var(${token})`;
  document.body.appendChild(el);
  const color = getComputedStyle(el).backgroundColor;
  el.remove();

  return color;
}

afterEach(() => {
  document.documentElement.removeAttribute('data-theme');
});

describe('light theme (default)', () => {
  it('surface-0 is white', () => {
    expect(resolveColorToken('--ds-surface-0')).toBe('rgb(255, 255, 255)');
  });

  it('surface-1 is off-white', () => {
    expect(resolveColorToken('--ds-surface-1')).toBe('rgb(250, 250, 250)');
  });

  it('text-1 is near-black', () => {
    expect(resolveColorToken('--ds-text-1')).toBe('rgb(36, 36, 41)');
  });

  it('border-1 is light grey', () => {
    expect(resolveColorToken('--ds-border-1')).toBe('rgb(238, 238, 238)');
  });
});

describe('dark theme', () => {
  beforeEach(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  });

  it('surface-0 is near-black', () => {
    expect(resolveColorToken('--ds-surface-0')).toBe('rgb(9, 9, 11)');
  });

  it('surface-1 is dark grey', () => {
    expect(resolveColorToken('--ds-surface-1')).toBe('rgb(36, 36, 41)');
  });

  it('text-1 is white', () => {
    expect(resolveColorToken('--ds-text-1')).toBe('rgb(255, 255, 255)');
  });

  it('border-1 is dark grey', () => {
    expect(resolveColorToken('--ds-border-1')).toBe('rgb(50, 50, 55)');
  });
});

describe('theme contrast — light vs dark', () => {
  it('surface-0 differs between themes', () => {
    const light = resolveColorToken('--ds-surface-0');
    document.documentElement.setAttribute('data-theme', 'dark');
    const dark = resolveColorToken('--ds-surface-0');
    expect(light).not.toBe(dark);
  });

  it('text-1 inverts between themes', () => {
    const lightText = resolveColorToken('--ds-text-1');
    document.documentElement.setAttribute('data-theme', 'dark');
    const darkText = resolveColorToken('--ds-text-1');
    // light text-1 (neutral-900) becomes dark surface-0 (neutral-950) equivalent
    expect(lightText).not.toBe(darkText);
  });
});

/** WCAG relative luminance of a computed color: rgb(…) or color(srgb …). */
function luminance(color: string): number {
  const numbers = color.match(/-?[\d.]+(?:e-?\d+)?/g)!.map(Number);
  const channels = color.startsWith('rgb') ? numbers.map((n) => n / 255) : numbers;
  const [r, g, b] = channels.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [a, b].map((token) => luminance(resolveColorToken(token))).sort((x, y) => y - x);

  return (hi + 0.05) / (lo + 0.05);
}

const intents = ['info', 'success', 'warning', 'danger', 'neutral'];

/** Every text/background pair the components use, including hover and pressed states. */
const textPairs = [
  ...['--ds-text-1', '--ds-text-2'].flatMap((text) =>
    ['--ds-surface-0', '--ds-surface-1', '--ds-neutral-subtle', '--ds-info-subtle'].map(
      (surface) => [text, surface] as const
    )
  ),
  ...intents.flatMap((intent) => [
    [`--ds-${intent}`, '--ds-surface-0'] as const,
    [`--ds-${intent}`, '--ds-surface-1'] as const,
    [`--ds-${intent}`, `--ds-${intent}-subtle`] as const,
    [`--ds-${intent}-active`, `--ds-${intent}-subtle`] as const,
    ['--ds-text-on-brand', `--ds-${intent}`] as const,
    ['--ds-text-on-brand', `--ds-${intent}-hover`] as const,
    ['--ds-text-on-brand', `--ds-${intent}-active`] as const,
  ]),
];

/** Field edges and focus rings (WCAG 1.4.11). */
const nonTextPairs = ['--ds-border-control', '--ds-ring'].flatMap((token) =>
  ['--ds-surface-0', '--ds-surface-1'].map((surface) => [token, surface] as const)
);

describe.each(['light', 'dark', 'retro-light', 'retro-dark', 'sanzo-152-light', 'sanzo-152-dark'])(
  'contrast in %s (WCAG AA)',
  (theme) => {
    beforeEach(() => {
      document.documentElement.setAttribute('data-theme', theme);
    });

    it.each(textPairs)('%s on %s is at least 4.5:1', (text, surface) => {
      expect(contrast(text, surface)).toBeGreaterThanOrEqual(4.5);
    });

    it.each(nonTextPairs)('%s on %s is at least 3:1', (token, surface) => {
      expect(contrast(token, surface)).toBeGreaterThanOrEqual(3);
    });
  }
);
