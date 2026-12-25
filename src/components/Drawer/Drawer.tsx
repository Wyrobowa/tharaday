import classnames from 'classnames';
import { createPortal } from 'react-dom';

import { useComponentId } from '../../hooks/useComponentId.ts';
import { useFocusTrap } from '../../hooks/useFocusTrap.ts';
import { CloseIcon } from '../../icons/icons.tsx';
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
  'aria-label': ariaLabel,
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
        aria-label={title ? undefined : ariaLabel}
        tabIndex={-1}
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
            aria-label="Close drawer"
            disabled={isLoading}
            icon={<CloseIcon size={10} />}
          />
        </div>
        <div className={styles.content}>{children}</div>
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>,
    document.body
  );
};
