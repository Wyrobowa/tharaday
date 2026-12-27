import type { InputHTMLAttributes } from 'react';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Extra class for the outer element. */
  className?: string;
  /** Visible label, connected to the checkbox. */
  label?: string;
  /** Marks the checkbox as invalid. Say what is wrong in `helperText`. */
  error?: boolean;
  /** Hint or error message under the checkbox, also read by screen readers. */
  helperText?: string;
}
