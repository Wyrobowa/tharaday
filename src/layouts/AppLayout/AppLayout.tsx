import classnames from 'classnames';

import { Box } from '../../components/Box/Box.tsx';
import { useComponentId } from '../../hooks/useComponentId.ts';
import { SkipLink } from '../SkipLink/SkipLink.tsx';
import styles from './AppLayout.module.css';
import type { AppLayoutProps } from './AppLayout.types.ts';

export const AppLayout = ({
  header,
  navbar,
  children,
  className,
  maxWidth = '75rem',
}: AppLayoutProps) => {
  const mainId = useComponentId('main');

  return (
    <div className={classnames(styles.root, className)}>
      <SkipLink targetId={mainId} />
      {header}
      {navbar}
      <main id={mainId} tabIndex={-1} className={styles.main}>
        <Box className={styles.container} maxWidth={maxWidth}>
          {children}
        </Box>
      </main>
    </div>
  );
};
