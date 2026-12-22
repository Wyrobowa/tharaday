import classnames from 'classnames';

import styles from './NavBar.module.css';
import type { NavBarProps } from './NavBar.types.ts';

/**
 * NavBar is a navigation component typically used for application-wide navigation.
 * It differs from Header as it focuses on navigational links rather than just branding and user actions.
 */
export const NavBar = ({
  id,
  items,
  activeId,
  logo,
  actions,
  onItemClick,
  className,
  maxWidth,
  orientation = 'horizontal',
  'aria-label': ariaLabel,
}: NavBarProps) => {
  return (
    <nav
      id={id}
      aria-label={ariaLabel}
      data-orientation={orientation}
      className={classnames(styles.root, styles[orientation], className)}
    >
      <div className={styles.container} style={{ maxWidth }}>
        {logo && <div className={styles.leftSection}>{logo}</div>}

        <div className={styles.nav}>
          <ul className={styles.navList}>
            {items.map((item) => {
              const isActive = activeId === item.id;
              const className = classnames(
                styles.navLink,
                isActive && styles.active,
                item.disabled && styles.disabled
              );
              const content = (
                <>
                  {item.icon && (
                    <span className={styles.icon} aria-hidden="true">
                      {item.icon}
                    </span>
                  )}
                  <span className={styles.label}>{item.label}</span>
                </>
              );

              return (
                <li key={item.id} className={styles.navItem}>
                  {item.href && !item.disabled ? (
                    <a
                      href={item.href}
                      className={className}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => onItemClick?.(item.id, item)}
                    >
                      {content}
                    </a>
                  ) : (
                    <button
                      type="button"
                      className={className}
                      onClick={() => !item.disabled && onItemClick?.(item.id, item)}
                      disabled={item.disabled}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {content}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {actions && <div className={styles.rightSection}>{actions}</div>}
      </div>
    </nav>
  );
};
