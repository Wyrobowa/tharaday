import type { AnchorHTMLAttributes, ElementType, ReactNode } from 'react';

export type LinkVariant = 'inline' | 'standalone';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Text of the link. */
  children: ReactNode;
  /** `inline` is underlined, for links inside text; `standalone` is underlined on hover. */
  variant?: LinkVariant;
  /** Opens in a new tab with a safe `rel`, shows an icon and says so to screen readers. */
  external?: boolean;
  /** Text read after the label when external. */
  externalLabel?: string;
  /** Render a router link instead of `<a>`, e.g. `as={RouterLink}`; other props pass through. */
  as?: ElementType;
}
