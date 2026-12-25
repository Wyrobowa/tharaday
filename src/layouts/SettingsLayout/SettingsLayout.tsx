import classnames from 'classnames';

import { useComponentId } from '../../hooks/useComponentId.ts';
import { SkipLink } from '../SkipLink/SkipLink.tsx';
import styles from './SettingsLayout.module.css';
import type { SettingsLayoutProps } from './SettingsLayout.types.tsx';

export const SettingsLayout = ({
  header,
  breadcrumbs,
  sidebar,
  children,
  className,
}: SettingsLayoutProps) => {
  const mainId = useComponentId('main');

  return (
    <div className={classnames(styles.root, className)}>
      <SkipLink targetId={mainId} />
      {header}
      <main id={mainId} tabIndex={-1} className={styles.main}>
        <div className={styles.container}>
          {breadcrumbs && <div className={styles.breadcrumbs}>{breadcrumbs}</div>}
          <div className={styles.layoutBody}>
            {sidebar && <aside className={styles.sidebar}>{sidebar}</aside>}
            <section className={styles.content}>{children}</section>
          </div>
        </div>
      </main>
    </div>
  );
};
