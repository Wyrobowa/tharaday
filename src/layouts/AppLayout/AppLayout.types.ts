import type { ReactNode } from 'react';

export interface AppLayoutProps {
  /** Additional class name for the layout root */
  className?: string;
  /** Max width for the main content container */
  maxWidth?: string | number;
  /** Header slot — render a pre-configured Header component */
  header?: ReactNode;
  /** NavBar slot — render a pre-configured NavBar component */
  navbar?: ReactNode;
  /** Main content */
  children: ReactNode;
}
