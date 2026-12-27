import type { TextareaHTMLAttributes } from 'react';

export type TextareaSize = 'sm' | 'md' | 'lg';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Extra class for the outer element. */
  className?: string;
  /** Size of the text and the space around it. */
  size?: TextareaSize;
  /** Marks the field as invalid. Say what is wrong in `helperText`. */
  error?: boolean;
  /** Visible label, connected to the field. */
  label?: string;
  /** Hint or error message under the field, also read by screen readers. */
  helperText?: string;
  /** Lines of text visible at once. */
  rows?: number;
  /** Stretches to the width of the container. */
  fullWidth?: boolean;
}
