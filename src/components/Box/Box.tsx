import classnames from 'classnames';

import styles from './Box.module.css';
import type { BoxProps } from './Box.types.ts';
import { getSpacingStyles } from './helpers/getSpacingStyles.ts';

export const Box = ({
  children,
  as: Component = 'div',
  display,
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
  gap,
  flexDirection,
  alignItems,
  justifyContent,
  flexWrap,
  flexGrow,
  flexShrink,
  flex,
  fullWidth,
  textAlign,
  width,
  height,
  maxWidth,
  gridTemplateColumns,
  backgroundColor,
  border,
  borderBottom,
  borderColor,
  borderRadius,
  className,
  style,
  ...props
}: BoxProps) => {
  const boxStyles = {
    ...style,
    flexGrow,
    flexShrink,
    flex,
    width,
    height,
    maxWidth,
    gridTemplateColumns,
    gap: typeof gap === 'string' ? gap : undefined,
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
        styles.box,
        display && styles[`display-${display}`],
        textAlign && styles[`textAlign-${textAlign}`],
        typeof padding === 'number' && styles[`p-${padding}`],
        typeof paddingX === 'number' && styles[`px-${paddingX}`],
        typeof paddingY === 'number' && styles[`py-${paddingY}`],
        typeof paddingTop === 'number' && styles[`pt-${paddingTop}`],
        typeof paddingBottom === 'number' && styles[`pb-${paddingBottom}`],
        typeof paddingLeft === 'number' && styles[`pl-${paddingLeft}`],
        typeof paddingRight === 'number' && styles[`pr-${paddingRight}`],
        typeof margin === 'number' && styles[`m-${margin}`],
        typeof marginX === 'number' && styles[`mx-${marginX}`],
        typeof marginY === 'number' && styles[`my-${marginY}`],
        typeof marginTop === 'number' && styles[`mt-${marginTop}`],
        typeof marginBottom === 'number' && styles[`mb-${marginBottom}`],
        typeof marginLeft === 'number' && styles[`ml-${marginLeft}`],
        typeof marginRight === 'number' && styles[`mr-${marginRight}`],
        typeof gap === 'number' && styles[`gap-${gap}`],
        flexDirection && styles[`flexDirection-${flexDirection}`],
        alignItems && styles[`alignItems-${alignItems}`],
        justifyContent && styles[`justifyContent-${justifyContent}`],
        flexWrap && styles[`flexWrap-${flexWrap}`],
        backgroundColor && styles[`bg-${backgroundColor}`],
        border && styles.border,
        borderBottom && styles.borderBottom,
        borderColor && styles[`borderColor-${borderColor}`],
        borderRadius && styles[`borderRadius-${borderRadius}`],
        fullWidth && styles.fullWidth,
        className
      )}
      style={boxStyles}
      {...props}
    >
      {children}
    </Component>
  );
};
