import type { ReactNode } from 'react';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';
export type TooltipVariant = 'dark' | 'light';

export interface TooltipProps {
  /** Id of the outer element; generated when omitted. */
  id?: string;
  /** The short text to show. */
  content: ReactNode;
  /** The element it describes. Use one that can take focus, such as a button. */
  children: ReactNode;
  /** Side of the element it appears on. */
  position?: TooltipPosition;
  /** Dark or light bubble. */
  variant?: TooltipVariant;
  /** Milliseconds to wait before showing it. */
  delay?: number;
  /** Extra class for the outer element. */
  className?: string;
}
