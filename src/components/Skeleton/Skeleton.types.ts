import type { HTMLAttributes } from 'react';

export type SkeletonVariant = 'text' | 'circular' | 'rectangular' | 'rounded';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** Extra class for the outer element. */
  className?: string;
  /** Shape of the placeholder. */
  variant?: SkeletonVariant;
  /** Width; numbers are pixels. */
  width?: string | number;
  /** Height; numbers are pixels. */
  height?: string | number;
  /** How it moves while waiting. */
  animation?: 'pulse' | 'wave' | 'none';
}
