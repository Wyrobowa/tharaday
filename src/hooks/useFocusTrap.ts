import { useEffect, useRef } from 'react';

const FOCUSABLE_SELECTORS =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const getFocusable = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS)).filter(
    (element) => element.tabIndex !== -1 && !element.closest('[aria-hidden="true"], [inert]')
  );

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
 * - Falls back to the container itself when nothing in it can take focus
 * - Restores focus to the previously focused element on close
 *
 * Returns a ref that must be attached to the container element, which needs `tabIndex={-1}`.
 */
export const useFocusTrap = <T extends HTMLElement>({
  isOpen,
  onClose,
  isLoading = false,
}: UseFocusTrapOptions) => {
  const containerRef = useRef<T>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  const isLoadingRef = useRef(isLoading);

  useEffect(() => {
    onCloseRef.current = onClose;
    isLoadingRef.current = isLoading;
  }, [onClose, isLoading]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        // Already handled by something open inside, such as a menu or a date picker.
        if (!event.defaultPrevented && !isLoadingRef.current) {
          onCloseRef.current();
        }

        return;
      }

      if (event.key === 'Tab' && containerRef.current) {
        const focusableElements = getFocusable(containerRef.current);
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (!firstElement || !lastElement) {
          event.preventDefault();
          containerRef.current.focus();

          return;
        }

        if (!containerRef.current.contains(document.activeElement)) {
          event.preventDefault();
          firstElement.focus();

          return;
        }

        if (event.shiftKey) {
          if (
            document.activeElement === firstElement ||
            document.activeElement === containerRef.current
          ) {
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
        const container = containerRef.current;
        if (container) {
          (getFocusable(container)[0] ?? container).focus();
        }
      });
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus.current?.focus();
    };
  }, [isOpen]);

  return containerRef;
};
