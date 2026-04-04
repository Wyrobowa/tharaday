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
