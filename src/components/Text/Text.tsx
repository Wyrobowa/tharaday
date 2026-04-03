import classnames from 'classnames';
import type { CSSProperties, ElementType } from 'react';

import { getSpacingStyles } from '../Box/helpers/getSpacingStyles.ts';
import styles from './Text.module.css';
import type { TextProps, TextVariant } from './Text.types.ts';

const variantElementMap: Record<TextVariant, ElementType> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  'body-lg': 'p',
  'body-md': 'p',
  'body-sm': 'p',
  label: 'span',
  code: 'code',
};

export const Text = ({
  children,
  variant = 'body-md',
  as,
  align,
  weight,
  color,
  noWrap,
  className,
  style,
  padding,
  paddingX,
  paddingY,
  paddingTop,
  paddingBottom,
  paddingLeft,
  paddingRight,
  margin,
  marginX,
  marginY,
  marginTop,
  marginBottom,
  marginLeft,
  marginRight,
  ...props
}: TextProps) => {
  const Component = as || variantElementMap[variant] || 'span';

  const spacingStyles: CSSProperties = {
    ...style,
    ...getSpacingStyles(
      'padding',
      padding,
      paddingX,
      paddingY,
      paddingTop,
      paddingBottom,
      paddingLeft,
      paddingRight
    ),
    ...getSpacingStyles(
      'margin',
      margin,
      marginX,
      marginY,
      marginTop,
      marginBottom,
      marginLeft,
      marginRight
    ),
  };

  return (
    <Component
      className={classnames(
        styles.root,
        styles[variant],
        align && styles[align],
        weight && styles[weight],
        color && styles[`color-${color}`],
        noWrap && styles.noWrap,
        className
      )}
      style={spacingStyles}
      {...props}
    >
      {children}
    </Component>
  );
};
