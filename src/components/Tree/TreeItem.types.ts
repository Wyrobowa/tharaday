import type { ReactNode } from 'react';

export interface TreeItemProps {
  /** The data to be displayed in the tree item */
  data: unknown;
  /** Label for the tree item (e.g., object key) */
  label?: string;
  /** Whether the tree items should be expanded by default */
  defaultExpanded?: boolean;
  /** Custom icon for expanded state */
  expandIcon?: ReactNode;
  /** Custom icon for collapsed state */
  collapseIcon?: ReactNode;
  /** Whether the tree item is a root element */
  isRoot?: boolean;
  /** ARIA level (depth in the tree, 1-based) */
  level: number;
  /** Total number of siblings at this level */
  setSize: number;
  /** 1-based position among siblings */
  posInSet: number;
}
