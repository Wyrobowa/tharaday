import type { SelectHTMLAttributes, ReactNode } from 'react';

export type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

type SelectBaseProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> & {
  className?: string;
  size?: SelectSize;
  error?: boolean;
  label?: string;
  helperText?: string;
  fullWidth?: boolean;
};

export type SelectProps =
  | (SelectBaseProps & { options: SelectOption[]; children?: never })
  | (SelectBaseProps & { options?: never; children?: ReactNode });
