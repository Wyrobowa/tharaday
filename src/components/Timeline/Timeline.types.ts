import type { ReactNode } from 'react';

export type TimelineIntent = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export interface TimelineItem {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  /** Shown above the title, e.g. "2 hours ago" or "12 March". */
  time?: ReactNode;
  /** Machine-readable time for the <time> element, e.g. "2026-03-12T09:30". */
  dateTime?: string;
  /** Marker colour. Colour alone carries no meaning for everyone, so say it in the title too. */
  intent?: TimelineIntent;
  /** Replaces the dot in the marker. */
  icon?: ReactNode;
}

export interface TimelineProps {
  items: TimelineItem[];
  /** Names the list, e.g. "Order history". */
  'aria-label'?: string;
  className?: string;
  id?: string;
}
