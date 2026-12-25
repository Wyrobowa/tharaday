import classnames from 'classnames';
import {
  cloneElement,
  isValidElement,
  type ReactElement,
  useEffect,
  useRef,
  useState,
} from 'react';

import { useComponentId } from '../../hooks/useComponentId.ts';
import { useKeepInView } from '../../hooks/useKeepInView.ts';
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
  const tooltipRef = useRef<HTMLDivElement>(null);

  useKeepInView(tooltipRef, isVisible);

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

  // On the document, so Escape also works when the tooltip was opened by hovering.
  useEffect(() => {
    if (!isVisible) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsVisible(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isVisible]);

  useEffect(
    () => () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    },
    []
  );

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
    >
      <div className={styles.trigger}>{trigger}</div>
      <div
        ref={tooltipRef}
        className={classnames(styles.tooltip, styles[position], styles[variant])}
        data-state={isVisible ? 'visible' : 'hidden'}
        id={tooltipId}
        role="tooltip"
      >
        {content}
      </div>
    </div>
  );
};
