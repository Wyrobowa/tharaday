import classnames from 'classnames';

import { Button } from '../Button/Button.tsx';
import styles from './Notification.module.css';
import type { NotificationProps } from './Notification.types.ts';

export const Notification = ({
  intent = 'neutral',
  title,
  children,
  onClose,
  className,
  ...props
}: NotificationProps) => {
  return (
    <div className={classnames(styles.root, styles[intent], className)} role="alert" {...props}>
      <div className={styles.content}>
        {title && <div className={styles.title}>{title}</div>}
        <div className={styles.message}>{children}</div>
      </div>
      {onClose && (
        <Button
          variant="subtle"
          size="xs"
          onClick={onClose}
          className={styles.closeButton}
          aria-label="Close notification"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path
              d="M1 1L9 9M9 1L1 9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </Button>
      )}
    </div>
  );
};
