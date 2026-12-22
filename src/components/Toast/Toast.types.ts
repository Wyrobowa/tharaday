import type { ReactNode } from 'react';

import type { NotificationIntent } from '../Notification/Notification.types.ts';

export type ToastPlacement =
  'top-left' | 'top' | 'top-right' | 'bottom-left' | 'bottom' | 'bottom-right';

export interface ToastOptions {
  /** Reuse an id to replace a toast that is already showing. */
  id?: string;
  title?: ReactNode;
  message: ReactNode;
  intent?: NotificationIntent;
  /** Milliseconds before it closes itself; null keeps it until dismissed. Defaults to the provider's duration. */
  duration?: number | null;
}

export interface ToastApi {
  /** Shows a toast and returns its id. */
  show: (toast: ToastOptions) => string;
  dismiss: (id: string) => void;
  dismissAll: () => void;
}

export interface ToastProviderProps {
  children: ReactNode;
  placement?: ToastPlacement;
  /** Default time on screen in milliseconds. */
  duration?: number;
  /** Most toasts shown at once; the oldest goes first. */
  max?: number;
  /** Accessible name of the toast region. */
  label?: string;
}
