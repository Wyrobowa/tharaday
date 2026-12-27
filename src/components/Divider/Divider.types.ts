import type { HTMLAttributes } from 'react';

export type DividerOrientation = 'horizontal' | 'vertical';

export interface DividerProps extends Omit<HTMLAttributes<HTMLHRElement>, 'color'> {
  /** Extra class for the line. */
  className?: string;
  /** Direction of the line. */
  orientation?: DividerOrientation;
  /** How thick the line is; numbers are pixels. */
  thickness?: number | string;
  /** How long the line is; numbers are pixels. */
  length?: number | string;
  /** Space on both sides of the line; numbers are pixels. */
  spacing?: number | string;
  /** Space at both ends of the line; numbers are pixels. */
  inset?: number | string;
}
