import clsx from 'clsx';

import styles from './Box.module.css';
import type { BoxProps } from './Box.types.ts';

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
  maxWidth,
  height,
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
    maxWidth,
    height,
    gridTemplateColumns,
  };

  return (
    <Component
      className={clsx(
        styles.box,
        display && styles[`display-${display}`],
        textAlign && styles[`textAlign-${textAlign}`],
        padding !== undefined && styles[`padding-${padding}`],
        paddingX !== undefined && styles[`paddingX-${paddingX}`],
        paddingY !== undefined && styles[`paddingY-${paddingY}`],
        paddingTop !== undefined && styles[`paddingTop-${paddingTop}`],
        paddingBottom !== undefined && styles[`paddingBottom-${paddingBottom}`],
        paddingLeft !== undefined && styles[`paddingLeft-${paddingLeft}`],
        paddingRight !== undefined && styles[`paddingRight-${paddingRight}`],
        margin !== undefined && styles[`margin-${margin}`],
        marginX !== undefined && styles[`marginX-${marginX}`],
        marginY !== undefined && styles[`marginY-${marginY}`],
        marginTop !== undefined && styles[`marginTop-${marginTop}`],
        marginBottom !== undefined && styles[`marginBottom-${marginBottom}`],
        marginLeft !== undefined && styles[`marginLeft-${marginLeft}`],
        marginRight !== undefined && styles[`marginRight-${marginRight}`],
        gap !== undefined && styles[`gap-${gap}`],
        flexDirection && styles[`flexDirection-${flexDirection}`],
        alignItems && styles[`alignItems-${alignItems}`],
        justifyContent && styles[`justifyContent-${justifyContent}`],
        flexWrap && styles[`flexWrap-${flexWrap}`],
        backgroundColor && styles[`backgroundColor-${backgroundColor}`],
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
