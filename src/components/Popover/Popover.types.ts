import type { ReactNode } from 'react';

export type PopoverPlacement = 'top' | 'bottom' | 'left' | 'right' | 'top-end' | 'bottom-end';

export interface PopoverProps {
  /** The element that opens it, usually a Button. */
  trigger: ReactNode;
  /** What is shown when it is open. */
  children: ReactNode;
  /** `top-end` and `bottom-end` line the content up with the trigger's right edge. */
  placement?: PopoverPlacement;
  /** Whether it is open, when you control it. */
  isOpen?: boolean;
  /** Called when it wants to open or close. */
  onOpenChange?: (open: boolean) => void;
  /** What the content is; also sets the trigger's `aria-haspopup`. Menu uses `menu`. */
  role?: 'dialog' | 'menu';
  /** Extra class for the outer element. */
  className?: string;
  /** Id of the element that names the content. Defaults to the trigger. */
  labelledBy?: string;
  /** Class for the floating content, e.g. to change its padding. */
  contentClassName?: string;
  /** Id of the outer element; generated when omitted. */
  id?: string;
}
