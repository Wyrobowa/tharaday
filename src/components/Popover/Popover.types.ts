import type { ReactNode } from 'react';

export type PopoverPlacement = 'top' | 'bottom' | 'left' | 'right' | 'top-end' | 'bottom-end';

export interface PopoverProps {
  trigger: ReactNode;
  children: ReactNode;
  /** `top-end` and `bottom-end` line the content up with the trigger's right edge. */
  placement?: PopoverPlacement;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** What the content is; also sets the trigger's `aria-haspopup`. Menu uses `menu`. */
  role?: 'dialog' | 'menu';
  className?: string;
  /** Id of the element that names the content. Defaults to the trigger. */
  labelledBy?: string;
  /** Class for the floating content, e.g. to change its padding. */
  contentClassName?: string;
  id?: string;
}
