import type { HTMLAttributes, ReactNode } from 'react';

import type { BoxBackgroundColor, BoxBorderColor } from '../Box/Box.types.ts';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  shadow?: 'none' | 'sm' | 'md';
  bordered?: boolean;
  borderColor?: BoxBorderColor;
  backgroundColor?: BoxBackgroundColor;
}

export interface CardHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: ReactNode;
  /** Heading level of the title, to fit the page's outline. */
  titleAs?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  subtitle?: ReactNode;
}

export type CardContentProps = HTMLAttributes<HTMLDivElement>;

export type CardFooterProps = HTMLAttributes<HTMLDivElement>;
