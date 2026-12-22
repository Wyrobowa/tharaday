import { createContext, useContext } from 'react';

import type { ToastApi } from '../components/Toast/Toast.types.ts';

export const ToastContext = createContext<ToastApi | null>(null);

/** Shows and dismisses toasts. Needs a ToastProvider above it. */
export const useToast = (): ToastApi => {
  const api = useContext(ToastContext);
  if (!api) {
    throw new Error('useToast must be used inside a ToastProvider');
  }

  return api;
};
