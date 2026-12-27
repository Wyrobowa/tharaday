import type { HTMLAttributes, ReactNode } from 'react';

export type EmptyStateSize = 'sm' | 'md' | 'lg';

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Says what is missing. */
  title: ReactNode;
  /** Explains why, or what to do next. */
  description?: ReactNode;
  /** Picture above the title; hidden from screen readers. */
  icon?: ReactNode;
  /** Usually a Button that helps the person get started. */
  action?: ReactNode;
  /** How big the text and spacing are. */
  size?: EmptyStateSize;
  /** Extra class for the outer element. */
  className?: string;
}
