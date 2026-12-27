import { type CSSProperties, type ReactNode, useSyncExternalStore } from 'react';

import styles from './TokenList.module.css';

const onThemeChange = (callback: () => void) => {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });

  return () => observer.disconnect();
};

/** Some themes mix their colors with color-mix(); show the result as a hex code instead. */
const mixToHex = (mix: string) => {
  const context = document.createElement('canvas').getContext('2d');

  if (!context) {
    return mix;
  }
  context.fillStyle = mix;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;

  return `#${[red, green, blue].map((part) => part.toString(16).padStart(2, '0')).join('')}`;
};

const readToken = (name: string) => {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const rem = /^([\d.]+)rem$/.exec(value);

  if (rem) {
    return `${value} (${Number(rem[1]) * 16}px)`;
  }

  return value.startsWith('color-mix(') ? mixToHex(value) : value;
};

const TokenValue = ({ name }: { name: string }) => (
  <span className={styles.value}>{useSyncExternalStore(onThemeChange, () => readToken(name))}</span>
);

interface TokenListProps {
  names: string[];
  /** Draws the token. The name and value next to it are always shown. */
  sample: (value: string) => ReactNode;
  layout?: 'grid' | 'rows';
}

export const TokenList = ({ names, sample, layout = 'rows' }: TokenListProps) => (
  <ul className={styles[layout]}>
    {names.map((name) => (
      <li key={name} className={styles.item}>
        {sample(`var(${name})`)}
        <div className={styles.label}>
          <code className={styles.name}>{name}</code>
          <TokenValue name={name} />
        </div>
      </li>
    ))}
  </ul>
);

export const Swatch = ({ style }: { style: CSSProperties }) => (
  <div aria-hidden="true" className={styles.swatch} style={style} />
);

export const Bar = ({ width }: { width: string }) => (
  <div aria-hidden="true" className={styles.bar} style={{ width }} />
);
