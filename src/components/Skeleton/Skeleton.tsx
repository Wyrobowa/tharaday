import classnames from 'classnames';

import { Box } from '../Box/Box.tsx';
import styles from './Skeleton.module.css';
import type { SkeletonProps } from './Skeleton.types.ts';

export const Skeleton = ({
  variant = 'rectangular',
  width,
  height,
  animation = 'pulse',
  className,
  style,
  'aria-hidden': ariaHidden,
  ...props
}: SkeletonProps) => {
  return (
    <Box
      className={classnames(
        styles.root,
        styles[variant],
        animation !== 'none' && styles[animation],
        className
      )}
      width={width}
      height={height}
      style={style}
      aria-hidden={ariaHidden ?? true}
      {...props}
    />
  );
};
