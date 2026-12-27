import type { HTMLAttributes, ReactNode } from 'react';

export type TagIntent = 'neutral' | 'success' | 'warning' | 'danger' | 'info';
export type TagSize = 'sm' | 'md' | 'lg';

export interface TagProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'onClick'> {
  /** Text of the tag. Also names the remove button. */
  label: string;
  /** Color that hints at the meaning. */
  intent?: TagIntent;
  /** How big it is. */
  size?: TagSize;
  /** Called by the remove button, which only shows when this is set. */
  onRemove?: () => void;
  /** Called when the tag is clicked. Setting it turns the tag into a button. */
  onClick?: () => void;
  /** Shown before the text; hidden from screen readers. */
  icon?: ReactNode;
  /** Dims the tag and turns off its buttons. */
  disabled?: boolean;
  /** Extra class for the outer element. */
  className?: string;
}
