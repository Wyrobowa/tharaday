import classnames from 'classnames';
import { createPortal } from 'react-dom';

import { useComponentId } from '../../hooks/useComponentId.ts';
import { useFocusTrap } from '../../hooks/useFocusTrap.ts';
import { Button } from '../Button/Button.tsx';
import styles from './Drawer.module.css';
import type { DrawerProps } from './Drawer.types.ts';

export const Drawer = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  placement = 'right',
  size = 'md',
  isLoading = false,
  className,
  id,
}: DrawerProps) => {
  const drawerRef = useFocusTrap<HTMLDivElement>({ isOpen, onClose, isLoading });
  const componentId = useComponentId('drawer', id);
  const titleId = `${componentId}-title`;

  if (!isOpen) {
    return null;
  }

  return createPortal(
    <div className={styles.overlay} onClick={() => !isLoading && onClose()}>
      <div
        id={componentId}
        ref={drawerRef}
        className={classnames(
          styles.drawer,
          styles[placement],
          styles[size],
          isLoading && styles.loading,
          className
        )}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
      >
        <div className={styles.header}>
          {title && (
            <h2 id={titleId} className={styles.title}>
              {title}
            </h2>
          )}
          <Button
            variant="subtle"
            size="sm"
            onClick={onClose}
            className={styles.closeButton}
            aria-label="Close drawer"
            disabled={isLoading}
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
        </div>
        <div className={styles.content}>{children}</div>
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>,
    document.body
  );
};
