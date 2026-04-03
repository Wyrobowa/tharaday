import type { HTMLAttributes, ReactNode } from 'react';

export type TagIntent = 'neutral' | 'success' | 'warning' | 'danger' | 'info';
export type TagSize = 'sm' | 'md' | 'lg';

export interface TagProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'onClick'> {
  label: string;
  intent?: TagIntent;
  size?: TagSize;
  onRemove?: () => void;
  onClick?: () => void;
  icon?: ReactNode;
  disabled?: boolean;
  className?: string;
}
