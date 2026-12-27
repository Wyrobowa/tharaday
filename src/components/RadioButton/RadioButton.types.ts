import type { InputHTMLAttributes } from 'react';

export type RadioButtonSize = 'sm' | 'md' | 'lg';

export interface RadioButtonProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Extra class for the outer element. */
  className?: string;
  /** How big the button and label are. */
  size?: RadioButtonSize;
  /** Visible label, connected to the radio button. */
  label?: string;
  /** Hint or error message under the radio button, also read by screen readers. */
  helperText?: string;
  /** Marks the radio button as invalid. Say what is wrong in `helperText`. */
  error?: boolean;
}
