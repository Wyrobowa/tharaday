import type { ReactNode } from 'react';

export interface AuthLayoutProps {
  className?: string;
  logo?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  children: ReactNode;
}
