import classnames from 'classnames';

import { ExternalLinkIcon } from '../../icons/icons.tsx';
import styles from './Link.module.css';
import type { LinkProps } from './Link.types.ts';

export const Link = ({
  children,
  variant = 'inline',
  external = false,
  externalLabel = '(opens in a new tab)',
  as: Component = 'a',
  className,
  target,
  rel,
  ...props
}: LinkProps) => {
  return (
    <Component
      className={classnames(styles.link, styles[variant], className)}
      target={external ? '_blank' : target}
      rel={external ? (rel ?? 'noopener noreferrer') : rel}
      {...props}
    >
      {children}
      {external && (
        <>
          <ExternalLinkIcon size="0.85em" className={styles.icon} />
          <span className={styles.visuallyHidden}>{` ${externalLabel}`}</span>
        </>
      )}
    </Component>
  );
};
