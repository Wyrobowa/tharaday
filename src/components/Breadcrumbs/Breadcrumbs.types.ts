import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  /** The BreadcrumbItems, from the top level down. */
  children?: ReactNode;
  /** Shown between the items; hidden from screen readers. */
  separator?: ReactNode;
  /** Extra class for the outer element. */
  className?: string;
}

export interface BreadcrumbItemProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Where the item leads. Without it, the item is plain text. */
  href?: string;
  /** Marks the page the person is on. It is shown as text, not as a link. */
  isCurrent?: boolean;
  /** Name of the page. */
  children: ReactNode;
}
