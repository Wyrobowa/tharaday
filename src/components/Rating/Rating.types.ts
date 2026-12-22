export type RatingSize = 'sm' | 'md' | 'lg';

export interface RatingProps {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** Number of stars. */
  max?: number;
  /** Show a score without letting it be changed; half stars are shown. */
  readOnly?: boolean;
  disabled?: boolean;
  /** Visible label. Without one, pass aria-label. */
  label?: string;
  'aria-label'?: string;
  /** Text for each choice; defaults to "3 of 5". */
  getValueText?: (value: number, max: number) => string;
  name?: string;
  size?: RatingSize;
  className?: string;
  id?: string;
}
