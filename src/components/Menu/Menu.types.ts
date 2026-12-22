import type { ReactElement, ReactNode } from 'react';

import type { PopoverPlacement } from '../Popover/Popover.types.ts';

export interface MenuAction {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Shown after the label, e.g. a keyboard shortcut. */
  hint?: string;
  disabled?: boolean;
  /** `danger` for destructive actions such as Delete. */
  intent?: 'neutral' | 'danger';
  onSelect?: () => void;
}

export interface MenuSeparator {
  type: 'separator';
}

export type MenuItem = MenuAction | MenuSeparator;

export interface MenuProps {
  /** The button that opens the menu. Gets the menu-button ARIA and keyboard handling. */
  trigger: ReactElement;
  items: MenuItem[];
  /** Called with the chosen item's id, after the item's own onSelect. */
  onSelect?: (id: string) => void;
  placement?: PopoverPlacement;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  id?: string;
}
