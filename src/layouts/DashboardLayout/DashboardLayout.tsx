import classnames from 'classnames';

import { useComponentId } from '../../hooks/useComponentId.ts';
import { SkipLink } from '../SkipLink/SkipLink.tsx';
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
  const mainId = useComponentId('main');

  return (
    <div className={classnames(styles.root, className)}>
      <SkipLink targetId={mainId} />
      {header}
      <main id={mainId} tabIndex={-1} className={styles.main}>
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
