import type { ReactNode } from 'react';

import type { NotificationIntent } from '../Notification/Notification.types.ts';

export type ToastPlacement =
  'top-left' | 'top' | 'top-right' | 'bottom-left' | 'bottom' | 'bottom-right';

export interface ToastOptions {
  /** Reuse an id to replace a toast that is already showing. */
  id?: string;
  /** Short heading above the message. */
  title?: ReactNode;
  /** What to tell the person. */
  message: ReactNode;
  /** Color and urgency, the same as in Notification. */
  intent?: NotificationIntent;
  /** Milliseconds before it closes itself; null keeps it until dismissed. Defaults to the provider's duration. */
  duration?: number | null;
}

export interface ToastApi {
  /** Shows a toast and returns its id. */
  show: (toast: ToastOptions) => string;
  /** Closes the toast with this id. */
  dismiss: (id: string) => void;
  /** Closes every toast. */
  dismissAll: () => void;
}

export interface ToastProviderProps {
  /** Your app. Anything inside can call `useToast()`. */
  children: ReactNode;
  /** Where on the screen toasts appear. */
  placement?: ToastPlacement;
  /** Default time on screen in milliseconds. */
  duration?: number;
  /** Most toasts shown at once; the oldest goes first. */
  max?: number;
  /** Accessible name of the toast region. */
  label?: string;
}
