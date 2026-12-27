import type { ReactNode } from 'react';

export interface ModalProps {
  /** Id of the dialog; generated when omitted. */
  id?: string;
  /** Whether it is showing. */
  isOpen: boolean;
  /** Called by the close button, Escape and a click outside. */
  onClose: () => void;
  /** Heading at the top; also names the dialog for screen readers. */
  title?: ReactNode;
  /** Main content. */
  children?: ReactNode;
  /** Kept at the bottom; usually buttons. */
  footer?: ReactNode;
  /** Widest it gets. `full` fills the screen. */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Keeps it from being closed while work is in progress. */
  isLoading?: boolean;
  /** Names the dialog for screen readers; needed when there is no `title`. */
  'aria-label'?: string;
  /** Extra class for the dialog. */
  className?: string;
}
