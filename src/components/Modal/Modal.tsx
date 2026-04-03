import classnames from 'classnames';

import { useComponentId } from '../../hooks/useComponentId.ts';
import { useFocusTrap } from '../../hooks/useFocusTrap.ts';
import { createPortal } from 'react-dom';

import styles from './Modal.module.css';
import type { ModalProps } from './Modal.types.ts';
import { Button } from '../Button/Button.tsx';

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
            className={styles.closeButton}
            aria-label="Close modal"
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
