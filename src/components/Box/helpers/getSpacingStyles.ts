import type { BoxPadding } from '../Box.types.ts';

const toSpaceValue = (value: BoxPadding): string => {
  if (typeof value === 'number') {
    return value === 0 ? '0' : `var(--ds-space-${value})`;
  }

  return value;
};

export const getSpacingStyles = (
  type: 'padding' | 'margin',
  prop: BoxPadding | undefined,
  propX: BoxPadding | undefined,
  propY: BoxPadding | undefined,
  propTop: BoxPadding | undefined,
  propBottom: BoxPadding | undefined,
  propLeft: BoxPadding | undefined,
  propRight: BoxPadding | undefined
) => {
  const styles: Record<string, string | undefined> = {};

  if (prop !== undefined) {
    styles[type] = toSpaceValue(prop);
  }
  if (propTop !== undefined) {
    styles[`${type}Top`] = toSpaceValue(propTop);
  }
  if (propBottom !== undefined) {
    styles[`${type}Bottom`] = toSpaceValue(propBottom);
  }
  if (propLeft !== undefined) {
    styles[`${type}Left`] = toSpaceValue(propLeft);
  }
  if (propRight !== undefined) {
    styles[`${type}Right`] = toSpaceValue(propRight);
  }
  if (propX !== undefined) {
    styles[`${type}Left`] = toSpaceValue(propX);
    styles[`${type}Right`] = toSpaceValue(propX);
  }
  if (propY !== undefined) {
    styles[`${type}Top`] = toSpaceValue(propY);
    styles[`${type}Bottom`] = toSpaceValue(propY);
  }

  return styles;
};
