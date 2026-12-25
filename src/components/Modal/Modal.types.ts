import type { ReactNode } from 'react';

export interface ModalProps {
  id?: string;
  isOpen: boolean;
  onClose: () => void;
  title?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  isLoading?: boolean;
  /** Names the dialog for screen readers; needed when there is no `title`. */
  'aria-label'?: string;
  className?: string;
}
