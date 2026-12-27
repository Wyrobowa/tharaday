import type { ReactNode } from 'react';

export type SegmentedControlSize = 'sm' | 'md' | 'lg';

export interface SegmentedControlOption {
  /** Identifies the option; passed to `onChange`. */
  value: string;
  /** What the option says; can be an icon. */
  label: ReactNode;
  /** Needed when the label is only an icon. */
  'aria-label'?: string;
  /** Shows the option, but it cannot be chosen. */
  disabled?: boolean;
}

export interface SegmentedControlProps {
  /** The options, in order. */
  options: SegmentedControlOption[];
  /** Chosen value when you control it. */
  value?: string;
  /** Starting value when you do not control it. */
  defaultValue?: string;
  /** Called with the newly chosen value. */
  onChange?: (value: string) => void;
  /** Visible label. Without one, pass aria-label. */
  label?: string;
  /** Names the group when there is no visible `label`. */
  'aria-label'?: string;
  /** Form field name; generated when omitted. */
  name?: string;
  /** How big it is. */
  size?: SegmentedControlSize;
  /** Turns off all the options. */
  disabled?: boolean;
  /** Stretches to the width of the container. */
  fullWidth?: boolean;
  /** Extra class for the outer element. */
  className?: string;
  /** Id of the outer element; generated when omitted. */
  id?: string;
}
