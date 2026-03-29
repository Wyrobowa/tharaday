import classnames from 'classnames';

import styles from './Badge.module.css';
import type { BadgeProps } from './Badge.types.ts';

export const Badge = ({
  variant = 'solid',
  size = 'md',
  intent = 'neutral',
  className,
  children,
  ...props
}: BadgeProps) => {
  return (
    <span
      className={classnames(styles.root, styles[variant], styles[size], styles[intent], className)}
      {...props}
    >
      {children}
    </span>
  );
};
