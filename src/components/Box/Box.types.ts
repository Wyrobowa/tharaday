import type { ElementType, HTMLAttributes, ReactNode } from 'react';

export type BoxPadding = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 14 | (string & {});
export type BoxMargin = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 14 | (string & {});
export type BoxGap = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 14 | (string & {});
export type BoxDisplay = 'block' | 'flex' | 'inline-flex' | 'grid' | 'inline-block' | 'none';
export type BoxFlexDirection = 'row' | 'column' | 'row-reverse' | 'column-reverse';
export type BoxAlignItems = 'stretch' | 'flex-start' | 'center' | 'flex-end' | 'baseline';
export type BoxJustifyContent =
  'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';

export type BoxBackgroundColor =
  | 'none'
  | 'main'
  | 'subtle'
  | 'info-subtle'
  | 'success-subtle'
  | 'warning-subtle'
  | 'danger-subtle';
export type BoxBorderColor = 'main' | 'subtle' | 'danger' | 'warning' | 'success' | 'info';
export type BoxBorderRadius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'full';

export interface SpacingProps {
  /** Space inside, on all sides. Numbers are steps of the spacing scale: 4 is 16px. */
  padding?: BoxPadding;
  /** Space inside, left and right. */
  paddingX?: BoxPadding;
  /** Space inside, top and bottom. */
  paddingY?: BoxPadding;
  /** Space inside, top only. */
  paddingTop?: BoxPadding;
  /** Space inside, bottom only. */
  paddingBottom?: BoxPadding;
  /** Space inside, left only. */
  paddingLeft?: BoxPadding;
  /** Space inside, right only. */
  paddingRight?: BoxPadding;
  /** Space outside, on all sides. Numbers are steps of the spacing scale: 4 is 16px. */
  margin?: BoxMargin;
  /** Space outside, left and right. */
  marginX?: BoxMargin;
  /** Space outside, top and bottom. */
  marginY?: BoxMargin;
  /** Space outside, top only. */
  marginTop?: BoxMargin;
  /** Space outside, bottom only. */
  marginBottom?: BoxMargin;
  /** Space outside, left only. */
  marginLeft?: BoxMargin;
  /** Space outside, right only. */
  marginRight?: BoxMargin;
}

export interface BoxProps extends HTMLAttributes<HTMLElement>, SpacingProps {
  /** What goes inside. */
  children?: ReactNode;
  /** HTML element or component to render, e.g. `section`. */
  as?: ElementType;
  /** How the content is laid out. */
  display?: BoxDisplay;
  /** Space between children in a flex or grid box. Numbers are steps of the spacing scale. */
  gap?: BoxGap;
  /** Direction of the children in a flex box. */
  flexDirection?: BoxFlexDirection;
  /** Lines children up across the direction of the box. */
  alignItems?: BoxAlignItems;
  /** Spreads children along the direction of the box. */
  justifyContent?: BoxJustifyContent;
  /** Extra class for the outer element. */
  className?: string;
  /** Whether children move to a new line when they do not fit. */
  flexWrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
  /** How much it grows to fill free space in a flex parent. */
  flexGrow?: number | string;
  /** How much it shrinks when a flex parent is too small. */
  flexShrink?: number | string;
  /** Shorthand for grow, shrink and starting size in a flex parent. */
  flex?: number | string;
  /** Stretches to the width of the container. */
  fullWidth?: boolean;
  /** Lines up the text. */
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  /** Width; numbers are pixels. */
  width?: string | number;
  /** Height; numbers are pixels. */
  height?: string | number;
  /** Widest it gets; numbers are pixels. */
  maxWidth?: string | number;
  /** Columns of a grid box, e.g. `1fr 1fr`. */
  gridTemplateColumns?: string;
  /** Background from the theme. */
  backgroundColor?: BoxBackgroundColor;
  /** Adds a border on all sides. */
  border?: boolean;
  /** Adds a border at the bottom only. */
  borderBottom?: boolean;
  /** Border color from the theme. Needs `border` or `borderBottom`. */
  borderColor?: BoxBorderColor;
  /** How round the corners are. */
  borderRadius?: BoxBorderRadius;
}
