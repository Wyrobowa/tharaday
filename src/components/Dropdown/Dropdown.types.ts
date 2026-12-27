import type { ReactNode } from 'react';

export type DropdownSize = 'sm' | 'md' | 'lg';
export type DropdownValue = string | number;

export interface DropdownOption {
  /** Identifies the option; passed to `onChange`. */
  value: DropdownValue;
  /** Text of the option. */
  label: string;
  /** Shows the option, but it cannot be chosen. */
  disabled?: boolean;
  /** Shown before the text. */
  icon?: ReactNode;
  /** Smaller text under the label. */
  description?: string;
}

interface DropdownBaseProps {
  /** The options, in order. */
  options: DropdownOption[];
  /** Shown when nothing is chosen. */
  placeholder?: string;
  /** Visible label, connected to the field. */
  label?: string;
  /** Names the field when there is no visible `label`. */
  'aria-label'?: string;
  /** Hint or error message under the field, also read by screen readers. */
  helperText?: string;
  /** Marks the field as invalid. Say what is wrong in `helperText`. */
  error?: boolean;
  /** Turns off the field. */
  disabled?: boolean;
  /** Height of the field and size of its text. */
  size?: DropdownSize;
  /** Extra class for the outer element. */
  className?: string;
  /** Id of the field, used to connect the label; generated when omitted. */
  id?: string;
  /** Stretches to the width of the container. */
  fullWidth?: boolean;
  /** Type to filter the options (an editable combobox). */
  searchable?: boolean;
  /** Shown when a search matches nothing. */
  noResultsText?: string;
}

export interface DropdownSingleProps extends DropdownBaseProps {
  /** Off: one option can be chosen. */
  multiple?: false;
  /** Chosen value when you control it. */
  value?: DropdownValue;
  /** Starting value when you do not control it. */
  defaultValue?: DropdownValue;
  /** Called with the newly chosen value. */
  onChange?: (value: DropdownValue) => void;
}

export interface DropdownMultipleProps extends DropdownBaseProps {
  /** Pick several options; the list stays open while choosing. */
  multiple: true;
  /** Chosen values when you control them. */
  value?: DropdownValue[];
  /** Starting values when you do not control them. */
  defaultValue?: DropdownValue[];
  /** Called with all the chosen values. */
  onChange?: (value: DropdownValue[]) => void;
}

export type DropdownProps = DropdownSingleProps | DropdownMultipleProps;
