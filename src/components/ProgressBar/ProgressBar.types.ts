export type ProgressBarSize = 'sm' | 'md' | 'lg';
export type ProgressBarIntent = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export interface ProgressBarProps {
  /** Id of the outer element; generated when omitted. */
  id?: string;
  /** How much is done, from 0 to `max`. */
  value: number;
  /** The value that means finished. */
  max?: number;
  /** How thick the bar is. */
  size?: ProgressBarSize;
  /** Color of the bar. */
  intent?: ProgressBarIntent;
  /** Shows the percentage. */
  showLabel?: boolean;
  /** Visible label; also names the bar for screen readers. */
  label?: string;
  /** Extra class for the outer element. */
  className?: string;
}
