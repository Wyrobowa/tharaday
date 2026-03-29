import clsx from 'clsx';

import styles from './AppLayout.module.css';
import type { AppLayoutProps } from './AppLayout.types.ts';
import { Box } from '../../components/Box/Box.tsx';

export const AppLayout = ({
  header,
  navbar,
  children,
  className,
  maxWidth = '75rem',
}: AppLayoutProps) => {
  return (
    <div className={clsx(styles.root, className)}>
      {header}
      {navbar}
      <main className={styles.main}>
        <Box className={styles.container} maxWidth={maxWidth}>
          {children}
        </Box>
      </main>
    </div>
  );
};
