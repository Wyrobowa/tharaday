import type { ElementType, HTMLAttributes, ReactNode } from 'react';

import type { SpacingProps } from '../Box/Box.types.ts';

export type TextVariant =
  'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body-lg' | 'body-md' | 'body-sm' | 'label' | 'code';

export type TextAlign = 'left' | 'center' | 'right' | 'justify';
export type FontWeight = 'regular' | 'medium' | 'bold';
export type TextColor = 'main' | 'subtle' | 'on-brand' | 'danger' | 'success' | 'warning' | 'info';

export interface TextProps extends HTMLAttributes<HTMLElement>, SpacingProps {
  /** Extra class for the text. */
  className?: string;
  /** The text. */
  children: ReactNode;
  /** Text style. It also picks the HTML element, e.g. `h2` or `p`. */
  variant?: TextVariant;
  /** HTML element to use instead, when the look and the heading level differ. */
  as?: ElementType;
  /** Lines up the text. */
  align?: TextAlign;
  /** How bold it is. */
  weight?: FontWeight;
  /** Text color from the theme. */
  color?: TextColor;
  /** Keeps the text on one line. */
  noWrap?: boolean;
}
