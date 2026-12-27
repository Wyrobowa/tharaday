import { create } from 'storybook/theming';

/** Sets the design system theme on the page. */
export const applyTheme = (name: string) => {
  const root = document.documentElement;

  if (name === 'light') {
    delete root.dataset.theme;
  } else {
    root.dataset.theme = name;
  }
};

/** Storybook needs plain colors, but some themes mix theirs with color-mix(). */
const readColor = (token: string) => {
  const value = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  const context = document.createElement('canvas').getContext('2d');

  if (!context) {
    return value;
  }
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;

  return `#${[red, green, blue].map((part) => part.toString(16).padStart(2, '0')).join('')}`;
};

/** Colors for the docs pages, taken from the design system theme set on the page. */
export const createDocsTheme = (name: string) =>
  create({
    base: name.endsWith('dark') ? 'dark' : 'light',
    colorPrimary: readColor('--ds-info'),
    colorSecondary: readColor('--ds-info'),
    appBg: readColor('--ds-surface-1'),
    appContentBg: readColor('--ds-surface-0'),
    appPreviewBg: readColor('--ds-surface-0'),
    appBorderColor: readColor('--ds-border-1'),
    textColor: readColor('--ds-text-1'),
    textMutedColor: readColor('--ds-text-2'),
    barBg: readColor('--ds-surface-0'),
    barTextColor: readColor('--ds-text-2'),
    barHoverColor: readColor('--ds-info'),
    barSelectedColor: readColor('--ds-info'),
    buttonBg: readColor('--ds-surface-1'),
    buttonBorder: readColor('--ds-border-control'),
    booleanBg: readColor('--ds-surface-2'),
    booleanSelectedBg: readColor('--ds-surface-0'),
    inputBg: readColor('--ds-surface-0'),
    inputBorder: readColor('--ds-border-control'),
    inputTextColor: readColor('--ds-text-1'),
  });
