import type { ReactNode } from 'react';

export type SegmentedControlSize = 'sm' | 'md' | 'lg';

export interface SegmentedControlOption {
  value: string;
  label: ReactNode;
  /** Needed when the label is only an icon. */
  'aria-label'?: string;
  disabled?: boolean;
}

export interface SegmentedControlProps {
  options: SegmentedControlOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Visible label. Without one, pass aria-label. */
  label?: string;
  'aria-label'?: string;
  /** Form field name; generated when omitted. */
  name?: string;
  size?: SegmentedControlSize;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
  id?: string;
}
