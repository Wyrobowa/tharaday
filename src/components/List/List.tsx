import classnames from 'classnames';
import type { CSSProperties } from 'react';

import { getSpacingStyles } from '../Box/helpers/getSpacingStyles.ts';
import styles from './List.module.css';
import type { ListProps } from './List.types.ts';
import { ListItem } from './ListItem.tsx';

export const List = ({
  children,
  variant = 'unordered',
  spacing = 0,
  className,
  margin,
  marginX,
  marginY,
  marginTop,
  marginBottom,
  marginLeft,
  marginRight,
  padding,
  paddingX,
  paddingY,
  paddingTop,
  paddingBottom,
  paddingLeft,
  paddingRight,
  style,
  ...props
}: ListProps) => {
  const Component = variant === 'ordered' ? 'ol' : 'ul';

  const listStyles: CSSProperties = {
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
    '--list-spacing': typeof spacing === 'number' ? `${spacing * 0.25}rem` : spacing,
  } as CSSProperties;

  return (
    <Component
      className={classnames(
        styles.root,
        styles[variant],
        typeof spacing === 'number' && styles[`gap-${spacing}`],
        // If it's 'none' variant or has an icon, we might want to use flex to handle alignment
        (variant === 'none' ||
          (typeof spacing === 'number' && spacing > 0) ||
          typeof spacing === 'string') &&
          styles.flex,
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
      style={listStyles}
      // Safari drops the list role from lists without bullets.
      role={variant === 'none' ? 'list' : undefined}
      {...props}
    >
      {children}
    </Component>
  );
};

List.Item = ListItem;
