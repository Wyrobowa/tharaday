import type { ReactNode } from 'react';

export type DrawerPlacement = 'left' | 'right' | 'top' | 'bottom';
export type DrawerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface DrawerProps {
  /** Whether it is showing. */
  isOpen: boolean;
  /** Called by the close button, Escape and a click outside. */
  onClose: () => void;
  /** Heading at the top; also names the drawer for screen readers. */
  title?: ReactNode;
  /** Main content. */
  children?: ReactNode;
  /** Kept at the bottom; usually buttons. */
  footer?: ReactNode;
  /** Edge of the screen it slides in from. */
  placement?: DrawerPlacement;
  /** Width of a side drawer, or height of a top or bottom one. */
  size?: DrawerSize;
  /** Keeps it from being closed while work is in progress. */
  isLoading?: boolean;
  /** Names the dialog for screen readers; needed when there is no `title`. */
  'aria-label'?: string;
  /** Extra class for the panel. */
  className?: string;
  /** Id of the panel; generated when omitted. */
  id?: string;
}
