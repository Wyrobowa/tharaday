import type { HTMLAttributes, ReactNode } from 'react';

import type { BoxBackgroundColor, BoxBorderColor } from '../Box/Box.types.ts';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Extra class for the outer element. */
  className?: string;
  /** Space inside the card. */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** How far the card seems to float above the page. */
  shadow?: 'none' | 'sm' | 'md';
  /** Draws a border around the card. */
  bordered?: boolean;
  /** Border color from the theme. */
  borderColor?: BoxBorderColor;
  /** Background from the theme. */
  backgroundColor?: BoxBackgroundColor;
}

export interface CardHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Heading of the card. */
  title?: ReactNode;
  /** Heading level of the title, to fit the page's outline. */
  titleAs?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  /** Smaller text under the title. */
  subtitle?: ReactNode;
}

export type CardContentProps = HTMLAttributes<HTMLDivElement>;

export type CardFooterProps = HTMLAttributes<HTMLDivElement>;
