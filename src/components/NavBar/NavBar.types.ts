import type { ReactNode } from 'react';

export interface NavBarItem {
  /** Identifies the item, e.g. for `activeId`. */
  id: string;
  /** What the item says. */
  label: ReactNode;
  /** Renders the item as a link instead of a button. */
  href?: string;
  /** Shown before the label; handy in a vertical sidebar. */
  icon?: ReactNode;
  /** Shows the item, but it cannot be used. */
  disabled?: boolean;
}

export type NavBarOrientation = 'horizontal' | 'vertical';

export interface NavBarProps {
  /** Id of the nav element. */
  id?: string;
  /**
   * The list of navigation items
   */
  items: NavBarItem[];
  /**
   * The ID of the currently active item
   */
  activeId?: string;
  /**
   * Optional logo or branding element
   */
  logo?: ReactNode;
  /**
   * Optional elements to show on the right side (e.g., user menu, search)
   */
  actions?: ReactNode;
  /**
   * Callback fired when an item is clicked
   */
  onItemClick?: (id: string, item: NavBarItem) => void;
  /**
   * Additional class names
   */
  className?: string;
  /**
   * Optional max width for the container
   */
  maxWidth?: string | number;
  /**
   * `vertical` lays it out as a sidebar: logo on top, items stacked, actions at the bottom
   */
  orientation?: NavBarOrientation;
  /**
   * Names the landmark; needed when a page has more than one nav
   */
  'aria-label'?: string;
}
