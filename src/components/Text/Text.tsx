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
        typeof padding === 'number' && styles[`p-${padding}`],
        typeof paddingX === 'number' && styles[`px-${paddingX}`],
        typeof paddingY === 'number' && styles[`py-${paddingY}`],
        typeof paddingTop === 'number' && styles[`pt-${paddingTop}`],
        typeof paddingBottom === 'number' && styles[`pb-${paddingBottom}`],
        typeof paddingLeft === 'number' && styles[`pl-${paddingLeft}`],
        typeof paddingRight === 'number' && styles[`pr-${paddingRight}`],
        typeof margin === 'number' && styles[`margin-${margin}`],
        typeof marginX === 'number' && styles[`marginX-${marginX}`],
        typeof marginY === 'number' && styles[`marginY-${marginY}`],
        typeof marginTop === 'number' && styles[`marginTop-${marginTop}`],
        typeof marginBottom === 'number' && styles[`marginBottom-${marginBottom}`],
        typeof marginLeft === 'number' && styles[`marginLeft-${marginLeft}`],
        typeof marginRight === 'number' && styles[`marginRight-${marginRight}`],
        className
      )}
      style={spacingStyles}
      {...props}
    >
      {children}
    </Component>
  );
};
