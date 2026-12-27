import type { ReactNode, SelectHTMLAttributes } from 'react';

export type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectOption {
  /** Sent when the option is chosen. */
  value: string | number;
  /** Text of the option. */
  label: string;
  /** Shows the option, but it cannot be chosen. */
  disabled?: boolean;
}

type SelectBaseProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> & {
  /** Extra class for the outer element. */
  className?: string;
  /** Height of the field and size of its text. */
  size?: SelectSize;
  /** Marks the field as invalid. Say what is wrong in `helperText`. */
  error?: boolean;
  /** Visible label, connected to the field. */
  label?: string;
  /** Hint or error message under the field, also read by screen readers. */
  helperText?: string;
  /** Stretches to the width of the container. */
  fullWidth?: boolean;
};

export type SelectProps =
  | (SelectBaseProps & {
      /** The options, in order. */
      options: SelectOption[];
      children?: never;
    })
  | (SelectBaseProps & {
      options?: never;
      /** `<option>` elements, instead of `options`. */
      children?: ReactNode;
    });
