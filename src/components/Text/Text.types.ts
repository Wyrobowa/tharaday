import type { ElementType, HTMLAttributes, ReactNode } from 'react';

import type { SpacingProps } from '../Box/Box.types.ts';

export type TextVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'body-lg'
  | 'body-md'
  | 'body-sm'
  | 'label'
  | 'code';

export type TextAlign = 'left' | 'center' | 'right' | 'justify';
export type FontWeight = 'regular' | 'medium' | 'bold';
export type TextColor = 'main' | 'subtle' | 'on-brand' | 'danger' | 'success' | 'warning' | 'info';

export interface TextProps extends HTMLAttributes<HTMLElement>, SpacingProps {
  className?: string;
  children: ReactNode;
  variant?: TextVariant;
  as?: ElementType;
  align?: TextAlign;
  weight?: FontWeight;
  color?: TextColor;
  noWrap?: boolean;
}
