export type ProgressBarSize = 'sm' | 'md' | 'lg';
export type ProgressBarIntent = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export interface ProgressBarProps {
  id?: string;
  value: number;
  max?: number;
  size?: ProgressBarSize;
  intent?: ProgressBarIntent;
  showLabel?: boolean;
  label?: string;
  className?: string;
}
