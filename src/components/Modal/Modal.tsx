import classnames from 'classnames';
import { createPortal } from 'react-dom';

import { useComponentId } from '../../hooks/useComponentId.ts';
import { useFocusTrap } from '../../hooks/useFocusTrap.ts';
import { CloseIcon } from '../../icons/icons.tsx';
import { Button } from '../Button/Button.tsx';
import styles from './Modal.module.css';
import type { ModalProps } from './Modal.types.ts';

export const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'md',
  isLoading = false,
  className,
  id,
  'aria-label': ariaLabel,
}: ModalProps) => {
  const modalRef = useFocusTrap<HTMLDivElement>({ isOpen, onClose, isLoading });
  const componentId = useComponentId('modal', id);
  const titleId = `${componentId}-title`;

  if (!isOpen) {
    return null;
  }

  return createPortal(
    <div className={styles.overlay} onClick={() => !isLoading && onClose()}>
      <div
        id={componentId}
        className={classnames(styles.modal, styles[size], isLoading && styles.loading, className)}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={title ? undefined : ariaLabel}
        tabIndex={-1}
        ref={modalRef}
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
            aria-label="Close modal"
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
