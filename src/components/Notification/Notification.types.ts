import type { HTMLAttributes, ReactNode } from 'react';

export type NotificationIntent = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export interface NotificationProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  className?: string;
  intent?: NotificationIntent;
  title?: ReactNode;
  children: ReactNode;
  onClose?: () => void;
}
