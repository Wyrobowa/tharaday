import classnames from 'classnames';
import {
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ReactElement,
} from 'react';

import { useComponentId } from '../../hooks/useComponentId.ts';
import styles from './Popover.module.css';
import type { PopoverProps } from './Popover.types.ts';

export const Popover = ({
  trigger,
  children,
  placement = 'bottom',
  isOpen: controlledOpen,
  onOpenChange,
  className,
  id,
}: PopoverProps) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;
  const componentId = useComponentId('popover', id);
  const contentId = `${componentId}-content`;
  const rootRef = useRef<HTMLDivElement>(null);

  const toggle = () => {
    const next = !isOpen;
    if (!isControlled) {
      setUncontrolledOpen(next);
    }
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleClickOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        if (!isControlled) {
          setUncontrolledOpen(false);
        }
        onOpenChange?.(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (!isControlled) {
          setUncontrolledOpen(false);
        }
        onOpenChange?.(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isControlled, onOpenChange]);

  const triggerElement = isValidElement(trigger)
    ? cloneElement(trigger as ReactElement<Record<string, unknown>>, {
        onClick: (e: React.MouseEvent) => {
          const existing = (trigger as ReactElement<Record<string, unknown>>).props.onClick;
          if (typeof existing === 'function') {
            existing(e);
          }
          toggle();
        },
        'aria-expanded': isOpen,
        'aria-controls': contentId,
        'aria-haspopup': 'dialog',
      })
    : trigger;

  return (
    <div ref={rootRef} className={classnames(styles.root, className)}>
      <div className={styles.trigger}>{triggerElement}</div>
      <div
        id={contentId}
        role="dialog"
        aria-modal="false"
        aria-hidden={!isOpen}
        className={classnames(styles.content, styles[placement], isOpen && styles.visible)}
      >
        {children}
      </div>
    </div>
  );
};
