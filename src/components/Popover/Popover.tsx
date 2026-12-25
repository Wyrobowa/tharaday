import classnames from 'classnames';
import {
  cloneElement,
  isValidElement,
  type ReactElement,
  useCallback,
  useRef,
  useState,
} from 'react';

import { useClickOutside } from '../../hooks/useClickOutside.ts';
import { useComponentId } from '../../hooks/useComponentId.ts';
import { useKeepInView } from '../../hooks/useKeepInView.ts';
import styles from './Popover.module.css';
import type { PopoverProps } from './Popover.types.ts';

export const Popover = ({
  trigger,
  children,
  placement = 'bottom',
  isOpen: controlledOpen,
  onOpenChange,
  role = 'dialog',
  className,
  contentClassName,
  labelledBy,
  id,
}: PopoverProps) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;
  const componentId = useComponentId('popover', id);
  const contentId = `${componentId}-content`;
  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const triggerId = isValidElement(trigger)
    ? ((trigger as ReactElement<{ id?: string }>).props.id ?? `${componentId}-trigger`)
    : undefined;

  const close = useCallback(() => {
    if (!isControlled) {
      setUncontrolledOpen(false);
    }
    onOpenChange?.(false);
  }, [isControlled, onOpenChange]);

  const toggle = () => {
    const next = !isOpen;
    if (!isControlled) {
      setUncontrolledOpen(next);
    }
    onOpenChange?.(next);
  };

  useClickOutside(rootRef, close, isOpen);
  useKeepInView(contentRef, isOpen);

  const triggerElement = isValidElement(trigger)
    ? cloneElement(trigger as ReactElement<Record<string, unknown>>, {
        id: triggerId,
        onClick: (e: React.MouseEvent) => {
          const existing = (trigger as ReactElement<Record<string, unknown>>).props.onClick;
          if (typeof existing === 'function') {
            existing(e);
          }
          toggle();
        },
        'aria-expanded': isOpen,
        'aria-controls': contentId,
        'aria-haspopup': role,
      })
    : trigger;

  return (
    <div ref={rootRef} className={classnames(styles.root, className)}>
      <div className={styles.trigger}>{triggerElement}</div>
      <div
        ref={contentRef}
        id={contentId}
        role={role}
        aria-labelledby={labelledBy ?? triggerId}
        aria-modal={role === 'dialog' ? false : undefined}
        aria-hidden={!isOpen}
        onKeyDown={(event) => {
          // The content is about to be hidden, so hand focus back first.
          if (event.key === 'Escape' && !event.defaultPrevented && triggerId) {
            document.getElementById(triggerId)?.focus();
          }
        }}
        className={classnames(
          styles.content,
          styles[placement],
          isOpen && styles.visible,
          contentClassName
        )}
      >
        {children}
      </div>
    </div>
  );
};
