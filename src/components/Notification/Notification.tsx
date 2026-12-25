import classnames from 'classnames';

import { CloseIcon } from '../../icons/icons.tsx';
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
    <div
      className={classnames(styles.root, styles[intent], className)}
      role={intent === 'danger' || intent === 'warning' ? 'alert' : 'status'}
      {...props}
    >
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
          icon={<CloseIcon size={10} />}
        />
      )}
    </div>
  );
};
