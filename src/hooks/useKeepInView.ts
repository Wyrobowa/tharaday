import { type RefObject, useLayoutEffect } from 'react';

const MARGIN = 8;

/**
 * Moves an absolutely positioned overlay sideways when it would run past the edge of
 * the page, as happens on small screens and at high zoom.
 */
export const useKeepInView = (ref: RefObject<HTMLElement | null>, isOpen: boolean): void => {
  useLayoutEffect(() => {
    const update = () => {
      const element = ref.current;
      if (!element) {
        return;
      }
      element.style.marginInline = '';
      const { left, right } = element.getBoundingClientRect();
      const pageWidth = document.documentElement.clientWidth;
      const shiftLeft = Math.min(0, pageWidth - MARGIN - right);
      const shift = shiftLeft + Math.max(0, MARGIN - (left + shiftLeft));
      if (shift !== 0 && right > left) {
        // Margins and not a transform, which Chrome keeps counting at its old place.
        element.style.marginInline = `${shift}px ${-shift}px`;
      }
    };
    update();
    window.addEventListener('resize', update);
    // Also when it first gets a size, such as in a tab panel that was hidden.
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
    if (ref.current) {
      observer?.observe(ref.current);
    }

    return () => {
      window.removeEventListener('resize', update);
      observer?.disconnect();
    };
  }, [ref, isOpen]);
};
