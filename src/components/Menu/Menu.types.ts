import type { ReactElement, ReactNode } from 'react';

import type { PopoverPlacement } from '../Popover/Popover.types.ts';

export interface MenuAction {
  /** Identifies the item; passed to `onSelect`. */
  id: string;
  /** What the item says. */
  label: string;
  /** Shown before the label. */
  icon?: ReactNode;
  /** Shown after the label, e.g. a keyboard shortcut. */
  hint?: string;
  /** Shows the item, but it cannot be chosen. */
  disabled?: boolean;
  /** `danger` for destructive actions such as Delete. */
  intent?: 'neutral' | 'danger';
  /** Called when this item is chosen. */
  onSelect?: () => void;
}

export interface MenuSeparator {
  /** Draws a line between groups of items. */
  type: 'separator';
}

export type MenuItem = MenuAction | MenuSeparator;

export interface MenuProps {
  /** The button that opens the menu. Gets the menu-button ARIA and keyboard handling. */
  trigger: ReactElement;
  /** Actions and separators, in order. */
  items: MenuItem[];
  /** Called with the chosen item's id, after the item's own onSelect. */
  onSelect?: (id: string) => void;
  /** Where the menu opens, relative to the trigger. */
  placement?: PopoverPlacement;
  /** Whether it is open, when you control it. */
  isOpen?: boolean;
  /** Called when it wants to open or close. */
  onOpenChange?: (open: boolean) => void;
  /** Extra class for the outer element. */
  className?: string;
  /** Id of the outer element; generated when omitted. */
  id?: string;
}
