import type { HTMLAttributes } from 'react';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  /** Address of the picture. If it fails to load, the fallback is shown. */
  src?: string;
  /** Text for screen readers; `name` is used when omitted. */
  alt?: string;
  /** The person's name. Its initials are shown when there is no picture. */
  name?: string;
  /** How big it is. */
  size?: AvatarSize;
  /** Text shown instead of the initials when there is no picture. */
  fallback?: string;
  /** Extra class for the outer element. */
  className?: string;
}
