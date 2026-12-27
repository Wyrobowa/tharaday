import type { InputHTMLAttributes } from 'react';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Extra class for the outer element. */
  className?: string;
  /** Visible label, connected to the switch. */
  label?: string;
  /** Hint under the switch, also read by screen readers. */
  helperText?: string;
}
