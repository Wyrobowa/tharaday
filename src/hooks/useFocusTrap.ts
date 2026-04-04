import { useEffect, useRef } from 'react';

const FOCUSABLE_SELECTORS =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

interface UseFocusTrapOptions {
  isOpen: boolean;
  onClose: () => void;
  isLoading?: boolean;
}

/**
 * Traps keyboard focus inside a container while it is open.
 *
 * - Locks body scroll and moves focus to the first focusable element on open
 * - Cycles Tab / Shift+Tab within the container
 * - Closes on Escape (unless isLoading)
 * - Restores focus to the previously focused element on close
 *
 * Returns a ref that must be attached to the container element.
 */
export const useFocusTrap = <T extends HTMLElement>({
  isOpen,
  onClose,
  isLoading = false,
}: UseFocusTrapOptions) => {
  const containerRef = useRef<T>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isLoading) {
        onCloseRef.current();

        return;
      }

      if (event.key === 'Tab' && containerRef.current) {
        const focusableElements =
          containerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS);
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (!firstElement || !lastElement) {
          return;
        }

        if (event.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            event.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            event.preventDefault();
          }
        }
      }
    };

    if (isOpen) {
      previousFocus.current = document.activeElement as HTMLElement;
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);

      requestAnimationFrame(() => {
        const focusableElements =
          containerRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS);
        if (focusableElements && focusableElements.length > 0) {
          focusableElements[0].focus();
        }
      });
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus.current?.focus();
    };
  }, [isOpen, isLoading]);

  return containerRef;
};
