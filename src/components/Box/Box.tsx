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
  m,
  mx,
  my,
  mt,
  mb,
  ml,
  mr,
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
        padding !== undefined && styles[`p-${padding}`],
        paddingX !== undefined && styles[`px-${paddingX}`],
        paddingY !== undefined && styles[`py-${paddingY}`],
        paddingTop !== undefined && styles[`pt-${paddingTop}`],
        paddingBottom !== undefined && styles[`pb-${paddingBottom}`],
        paddingLeft !== undefined && styles[`pl-${paddingLeft}`],
        paddingRight !== undefined && styles[`pr-${paddingRight}`],
        (margin !== undefined || m !== undefined) && styles[`m-${margin ?? m}`],
        (marginX !== undefined || mx !== undefined) && styles[`mx-${marginX ?? mx}`],
        (marginY !== undefined || my !== undefined) && styles[`my-${marginY ?? my}`],
        (marginTop !== undefined || mt !== undefined) && styles[`mt-${marginTop ?? mt}`],
        (marginBottom !== undefined || mb !== undefined) && styles[`mb-${marginBottom ?? mb}`],
        (marginLeft !== undefined || ml !== undefined) && styles[`ml-${marginLeft ?? ml}`],
        (marginRight !== undefined || mr !== undefined) && styles[`mr-${marginRight ?? mr}`],
        gap !== undefined && styles[`gap-${gap}`],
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
