import classnames from 'classnames';

import styles from './EmptyState.module.css';
import type { EmptyStateProps } from './EmptyState.types.ts';

export const EmptyState = ({
  title,
  description,
  icon,
  action,
  size = 'md',
  className,
  ...props
}: EmptyStateProps) => {
  return (
    <div className={classnames(styles.root, styles[size], className)} {...props}>
      {icon && (
        <div className={styles.icon} aria-hidden="true">
          {icon}
        </div>
      )}
      <div className={styles.content}>
        <p className={styles.title}>{title}</p>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
};
