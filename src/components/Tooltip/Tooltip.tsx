import classnames from 'classnames';
import {
  useState,
  useRef,
  isValidElement,
  cloneElement,
  type KeyboardEvent,
  type ReactElement,
} from 'react';

import { useComponentId } from '../../hooks/useComponentId.ts';
import styles from './Tooltip.module.css';
import type { TooltipProps } from './Tooltip.types.ts';

export const Tooltip = ({
  content,
  children,
  position = 'top',
  variant = 'dark',
  delay = 200,
  className,
  id,
}: TooltipProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const componentId = useComponentId('tooltip', id);
  const tooltipId = `${componentId}-content`;

  const showTooltip = () => {
    timeoutRef.current = window.setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  const hideTooltip = () => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      hideTooltip();
    }
  };

  const trigger = isValidElement(children)
    ? (() => {
        const child = children as ReactElement<{ 'aria-describedby'?: string }>;
        return cloneElement(child, {
          'aria-describedby': [child.props['aria-describedby'], tooltipId]
            .filter(Boolean)
            .join(' '),
        });
      })()
    : children;

  return (
    <div
      id={componentId}
      className={classnames(styles.root, className)}
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onFocus={showTooltip}
      onBlur={hideTooltip}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.trigger}>{trigger}</div>
      <div
        className={classnames(
          styles.tooltip,
          styles[position],
          styles[variant],
          isVisible && styles.visible
        )}
        id={tooltipId}
        role="tooltip"
      >
        {content}
      </div>
    </div>
  );
};
