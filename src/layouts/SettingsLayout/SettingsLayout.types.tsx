import type { ReactNode } from 'react';

export interface SettingsLayoutProps {
  className?: string;
  /** Header slot — render a pre-configured Header component */
  header?: ReactNode;
  breadcrumbs?: ReactNode;
  sidebar?: ReactNode;
  children: ReactNode;
}
