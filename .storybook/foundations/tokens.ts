// Every theme defines the same names, so the default one stands for all.
import themeCss from '../../src/styles/themes/light.css?raw';
import coreCss from '../../src/styles/tokens.css?raw';

const namesIn = (css: string) => [
  ...new Set([...css.matchAll(/^\s*(--ds-[\w-]+):/gm)].map((match) => match[1])),
];

/** Names from tokens.css: the same in every theme. */
export const coreTokens = namesIn(coreCss);
/** Names from the theme files: colors. */
export const themeTokens = namesIn(themeCss);
