import type { SVGProps } from 'react';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  /** Width and height; a number is pixels. Defaults to 1em, so the icon follows font size. */
  size?: number | string;
  /** Accessible name. Without it the icon is decorative and hidden from assistive tech. */
  title?: string;
  /** Line width in screen pixels, the same at every size. */
  strokeWidth?: number;
}
