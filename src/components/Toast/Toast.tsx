import classnames from 'classnames';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { ToastContext } from '../../hooks/useToast.ts';
import { Notification } from '../Notification/Notification.tsx';
import styles from './Toast.module.css';
import type { ToastApi, ToastOptions, ToastProviderProps } from './Toast.types.ts';

/** `instance` changes every time a toast is shown, so a replaced toast restarts its timer. */
type ActiveToast = ToastOptions & { id: string; instance: number };

let counter = 0;

interface ToastItemProps {
  toast: ActiveToast;
  duration: number | null;
  onDismiss: (id: string) => void;
}

const ToastItem = ({ toast, duration, onDismiss }: ToastItemProps) => {
  const [paused, setPaused] = useState(false);
  const remaining = useRef(duration);
  const { id } = toast;

  useEffect(() => {
    if (remaining.current === null || paused) {
      return;
    }
    const startedAt = Date.now();
    const timer = setTimeout(() => onDismiss(id), remaining.current);

    return () => {
      clearTimeout(timer);
      if (remaining.current !== null) {
        remaining.current -= Date.now() - startedAt;
      }
    };
  }, [paused, onDismiss, id]);

  return (
    <div
      className={styles.item}
      // Pause while someone is reading or using it (WCAG 2.2.1).
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Notification
        intent={toast.intent}
        title={toast.title}
        onClose={() => onDismiss(id)}
        // Danger interrupts; everything else waits for the polite region to be read.
        role={toast.intent === 'danger' ? 'alert' : undefined}
        className={styles.notification}
      >
        {toast.message}
      </Notification>
    </div>
  );
};

/** Provides useToast() to its children and shows the toasts in a fixed corner of the screen. */
export const ToastProvider = ({
  children,
  placement = 'bottom-right',
  duration = 5000,
  max = 3,
  label = 'Notifications',
}: ToastProviderProps) => {
  const [toasts, setToasts] = useState<ActiveToast[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const api = useMemo<ToastApi>(
    () => ({
      show: (toast) => {
        counter += 1;
        const id = toast.id ?? `toast-${counter}`;
        const instance = counter;
        setToasts((current) =>
          [...current.filter((existing) => existing.id !== id), { ...toast, id, instance }].slice(
            -max
          )
        );

        return id;
      },
      dismiss,
      dismissAll: () => setToasts([]),
    }),
    [dismiss, max]
  );

  const region = (
    <section
      aria-label={label}
      className={classnames(styles.region, styles[placement])}
      aria-live="polite"
      aria-relevant="additions"
    >
      {toasts.map((toast) => (
        <ToastItem
          key={toast.instance}
          toast={toast}
          duration={toast.duration === undefined ? duration : toast.duration}
          onDismiss={dismiss}
        />
      ))}
    </section>
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      {typeof document === 'undefined' ? null : createPortal(region, document.body)}
    </ToastContext.Provider>
  );
};
