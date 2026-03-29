import type { ReactNode } from 'react';

export interface DashboardLayoutProps {
  className?: string;
  /** Header slot — render a pre-configured Header component */
  header?: ReactNode;
  breadcrumbs?: ReactNode;
  actions?: ReactNode;
  stats?: ReactNode;
  children: ReactNode;
}
