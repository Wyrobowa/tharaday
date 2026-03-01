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
    height,
    gridTemplateColumns,
    padding: typeof padding === 'string' ? padding : undefined,
    paddingLeft: typeof paddingLeft === 'string' ? paddingLeft : undefined,
    paddingRight: typeof paddingRight === 'string' ? paddingRight : undefined,
    paddingTop: typeof paddingTop === 'string' ? paddingTop : undefined,
    paddingBottom: typeof paddingBottom === 'string' ? paddingBottom : undefined,
    margin: typeof margin === 'string' ? margin : undefined,
    marginLeft: typeof marginLeft === 'string' ? marginLeft : undefined,
    marginRight: typeof marginRight === 'string' ? marginRight : undefined,
    marginTop: typeof marginTop === 'string' ? marginTop : undefined,
    marginBottom: typeof marginBottom === 'string' ? marginBottom : undefined,
    gap: typeof gap === 'string' ? gap : undefined,
  };

  if (typeof paddingX === 'string') {
    boxStyles.paddingLeft = paddingX;
    boxStyles.paddingRight = paddingX;
  }
  if (typeof paddingY === 'string') {
    boxStyles.paddingTop = paddingY;
    boxStyles.paddingBottom = paddingY;
  }
  if (typeof marginX === 'string') {
    boxStyles.marginLeft = marginX;
    boxStyles.marginRight = marginX;
  }
  if (typeof marginY === 'string') {
    boxStyles.marginTop = marginY;
    boxStyles.marginBottom = marginY;
  }

  return (
    <Component
      className={clsx(
        styles.box,
        display && styles[`display-${display}`],
        textAlign && styles[`textAlign-${textAlign}`],
        padding !== undefined && typeof padding === 'number' && styles[`p-${padding}`],
        paddingX !== undefined && typeof paddingX === 'number' && styles[`px-${paddingX}`],
        paddingY !== undefined && typeof paddingY === 'number' && styles[`py-${paddingY}`],
        paddingTop !== undefined && typeof paddingTop === 'number' && styles[`pt-${paddingTop}`],
        paddingBottom !== undefined &&
          typeof paddingBottom === 'number' &&
          styles[`pb-${paddingBottom}`],
        paddingLeft !== undefined && typeof paddingLeft === 'number' && styles[`pl-${paddingLeft}`],
        paddingRight !== undefined &&
          typeof paddingRight === 'number' &&
          styles[`pr-${paddingRight}`],
        margin !== undefined && typeof margin === 'number' && styles[`margin-${margin}`],
        marginX !== undefined && typeof marginX === 'number' && styles[`marginX-${marginX}`],
        marginY !== undefined && typeof marginY === 'number' && styles[`marginY-${marginY}`],
        marginTop !== undefined &&
          typeof marginTop === 'number' &&
          styles[`marginTop-${marginTop}`],
        marginBottom !== undefined &&
          typeof marginBottom === 'number' &&
          styles[`marginBottom-${marginBottom}`],
        marginLeft !== undefined &&
          typeof marginLeft === 'number' &&
          styles[`marginLeft-${marginLeft}`],
        marginRight !== undefined &&
          typeof marginRight === 'number' &&
          styles[`marginRight-${marginRight}`],
        gap !== undefined && typeof gap === 'number' && styles[`gap-${gap}`],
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
