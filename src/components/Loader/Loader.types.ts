export type LoaderSize = 'sm' | 'md' | 'lg';
export type LoaderIntent = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export interface LoaderProps {
  /** Id of the loader. */
  id?: string;
  /** How big the spinner is. */
  size?: LoaderSize;
  /** Color of the spinner. */
  intent?: LoaderIntent;
  /** Read by screen readers. */
  label?: string;
  /** Extra class for the outer element. */
  className?: string;
}
