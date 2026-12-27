import type { ReactNode } from 'react';

export interface AccordionItem {
  /** Identifies the item, e.g. for `defaultExpanded`. */
  id: string;
  /** Always visible; click it to open or close the item. */
  title: ReactNode;
  /** Shown when the item is open. */
  content: ReactNode;
  /** The item cannot be opened or closed. */
  isDisabled?: boolean;
}

export type AccordionVariant = 'default' | 'ghost' | 'separated' | 'bordered';
export type AccordionSize = 'sm' | 'md' | 'lg';

export interface AccordionProps {
  /** The sections, in order. */
  items: AccordionItem[];
  /** Lets several items be open at once. */
  allowMultiple?: boolean;
  /** Ids of the items open at the start. */
  defaultExpanded?: string[];
  /** Look of the borders and background. */
  variant?: AccordionVariant;
  /** How big the text and spacing are. */
  size?: AccordionSize;
  /** Heading level of the item titles, to fit the page's outline. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** Extra class for the outer element. */
  className?: string;
  /** Id of the outer element; generated when omitted. */
  id?: string;
}
