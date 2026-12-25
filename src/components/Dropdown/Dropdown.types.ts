import type { ReactNode } from 'react';

export type DropdownSize = 'sm' | 'md' | 'lg';
export type DropdownValue = string | number;

export interface DropdownOption {
  value: DropdownValue;
  label: string;
  disabled?: boolean;
  icon?: ReactNode;
  description?: string;
}

interface DropdownBaseProps {
  options: DropdownOption[];
  placeholder?: string;
  label?: string;
  /** Names the field when there is no visible `label`. */
  'aria-label'?: string;
  helperText?: string;
  error?: boolean;
  disabled?: boolean;
  size?: DropdownSize;
  className?: string;
  id?: string;
  fullWidth?: boolean;
  /** Type to filter the options (an editable combobox). */
  searchable?: boolean;
  /** Shown when a search matches nothing. */
  noResultsText?: string;
}

export interface DropdownSingleProps extends DropdownBaseProps {
  multiple?: false;
  value?: DropdownValue;
  defaultValue?: DropdownValue;
  onChange?: (value: DropdownValue) => void;
}

export interface DropdownMultipleProps extends DropdownBaseProps {
  /** Pick several options; the list stays open while choosing. */
  multiple: true;
  value?: DropdownValue[];
  defaultValue?: DropdownValue[];
  onChange?: (value: DropdownValue[]) => void;
}

export type DropdownProps = DropdownSingleProps | DropdownMultipleProps;
