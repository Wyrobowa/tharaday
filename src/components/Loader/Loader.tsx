import classnames from 'classnames';

import styles from './Loader.module.css';
import type { LoaderProps } from './Loader.types.ts';

export const Loader = ({
  id,
  size = 'md',
  intent = 'neutral',
  label = 'Loading',
  className,
}: LoaderProps) => {
  return (
    <div
      id={id}
      className={classnames(styles.loader, styles[size], styles[intent], className)}
      role="status"
    >
      <span className={styles.visuallyHidden}>{label}</span>
    </div>
  );
};
