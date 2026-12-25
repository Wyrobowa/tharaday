import classnames from 'classnames';

import styles from './Timeline.module.css';
import type { TimelineProps } from './Timeline.types.ts';

/** A history of events, oldest or newest first, as an ordered list. */
export const Timeline = ({ items, 'aria-label': ariaLabel, className, id }: TimelineProps) => {
  return (
    <ol role="list" id={id} aria-label={ariaLabel} className={classnames(styles.root, className)}>
      {items.map((item) => (
        <li key={item.id} className={styles.item} data-intent={item.intent ?? 'neutral'}>
          <span
            className={classnames(styles.marker, item.icon != null && styles.hasIcon)}
            aria-hidden
          >
            {item.icon ?? <span className={styles.dot} />}
          </span>
          <div className={styles.content}>
            {item.time && (
              <time className={styles.time} dateTime={item.dateTime}>
                {item.time}
              </time>
            )}
            <div className={styles.title}>{item.title}</div>
            {item.description && <div className={styles.description}>{item.description}</div>}
          </div>
        </li>
      ))}
    </ol>
  );
};
