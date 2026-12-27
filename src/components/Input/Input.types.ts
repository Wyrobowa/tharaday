import type { InputHTMLAttributes } from 'react';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Extra class for the outer element. */
  className?: string;
  /** Height of the field and size of its text. */
  size?: InputSize;
  /** Marks the field as invalid. Say what is wrong in `helperText`. */
  error?: boolean;
  /** Visible label, connected to the field. */
  label?: string;
  /** Hint or error message under the field, also read by screen readers. */
  helperText?: string;
  /** Stretches to the width of the container. */
  fullWidth?: boolean;
}
