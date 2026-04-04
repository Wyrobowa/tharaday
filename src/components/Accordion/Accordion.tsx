import classNames from 'classnames';
import { useState } from 'react';

import { useComponentId } from '../../hooks/useComponentId.ts';

import styles from './Accordion.module.css';
import type { AccordionProps } from './Accordion.types.ts';

export const Accordion = ({
  items,
  allowMultiple = false,
  defaultExpanded = [],
  variant = 'default',
  size = 'md',
  className,
  id,
}: AccordionProps) => {
  const componentId = useComponentId('accordion', id);
  const [expandedItems, setExpandedItems] = useState<string[]>(defaultExpanded);

  const toggleItem = (id: string) => {
    setExpandedItems((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (allowMultiple) {
        return [...prev, id];
      }

      return [id];
    });
  };

  return (
    <div
      id={componentId}
      className={classNames(styles.root, styles[variant], styles[size], className)}
    >
      {items.map((item) => {
        const isExpanded = expandedItems.includes(item.id);

        return (
          <div key={item.id} className={styles.item}>
            <button
              type="button"
              id={`${componentId}-header-${item.id}`}
              className={styles.header}
              onClick={() => toggleItem(item.id)}
              disabled={item.isDisabled}
              aria-expanded={isExpanded}
              aria-controls={`${componentId}-content-${item.id}`}
            >
              <span>{item.title}</span>
              <span
                className={classNames(styles.icon, isExpanded && styles.iconExpanded)}
                aria-hidden="true"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M2.5 4.5L6 8L9.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>
            <div
              id={`${componentId}-content-${item.id}`}
              role="region"
              aria-labelledby={`${componentId}-header-${item.id}`}
              className={classNames(styles.contentWrapper, isExpanded && styles.contentExpanded)}
            >
              <div className={styles.content}>
                <div
                  className={classNames(
                    styles.contentBody,
                    isExpanded && styles.contentBodyExpanded
                  )}
                >
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
