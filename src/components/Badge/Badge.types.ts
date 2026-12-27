import type { HTMLAttributes } from 'react';

export type BadgeVariant = 'solid' | 'subtle' | 'outline';
export type BadgeSize = 'sm' | 'md' | 'lg';
export type BadgeIntent = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Extra class for the badge. */
  className?: string;
  /** How strong it looks: filled, tinted or outlined. */
  variant?: BadgeVariant;
  /** How big it is. */
  size?: BadgeSize;
  /** Color that hints at the meaning. Say it in the text too. */
  intent?: BadgeIntent;
}
