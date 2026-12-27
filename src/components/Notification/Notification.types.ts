import type { HTMLAttributes, ReactNode } from 'react';

export type NotificationIntent = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export interface NotificationProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Extra class for the outer element. */
  className?: string;
  /** Color and urgency. `danger` and `warning` interrupt screen readers; the others wait. */
  intent?: NotificationIntent;
  /** Short heading above the message. */
  title?: ReactNode;
  /** The message. */
  children: ReactNode;
  /** Called by the close button, which only shows when this is set. */
  onClose?: () => void;
}
