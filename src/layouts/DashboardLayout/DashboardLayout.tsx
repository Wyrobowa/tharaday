import classnames from 'classnames';

import styles from './DashboardLayout.module.css';
import type { DashboardLayoutProps } from './DashboardLayout.types.tsx';

export const DashboardLayout = ({
  header,
  breadcrumbs,
  actions,
  stats,
  children,
  className,
}: DashboardLayoutProps) => {
  return (
    <div className={classnames(styles.root, className)}>
      {header}
      <main className={styles.main}>
        <div className={styles.container}>
          {(breadcrumbs || actions) && (
            <div className={styles.topBar}>
              <div className={styles.breadcrumbs}>{breadcrumbs}</div>
              <div className={styles.actions}>{actions}</div>
            </div>
          )}
          {stats && <div className={styles.stats}>{stats}</div>}
          <div className={styles.content}>{children}</div>
        </div>
      </main>
    </div>
  );
};
