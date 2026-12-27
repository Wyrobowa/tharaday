import type { InputHTMLAttributes } from 'react';

export type SliderSize = 'sm' | 'md' | 'lg';
export type SliderValue = number | [number, number];

export interface SliderProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size' | 'value' | 'defaultValue' | 'onChange'
> {
  /** Extra class for the outer element. */
  className?: string;
  /** How big the track and handles are. */
  size?: SliderSize;
  /** Visible label. Also names both handles of a range. */
  label?: string;
  /** Hint under the slider, also read by screen readers. */
  helperText?: string;
  /** Stretches to the width of the container. */
  fullWidth?: boolean;
  /** Shows the current value next to the label. */
  showValue?: boolean;
  /** Adds number fields for typing an exact value. */
  showInputs?: boolean;
  /** Value when you control it. A pair of numbers makes a range with two handles. */
  value?: SliderValue;
  /** Starting value when you do not control it. A pair makes a range. */
  defaultValue?: SliderValue;
  /** Called with the new number, or the new pair for a range. */
  onValueChange?: (value: SliderValue) => void;
}
