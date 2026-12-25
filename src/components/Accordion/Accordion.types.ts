import type { ReactNode } from 'react';

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
  isDisabled?: boolean;
}

export type AccordionVariant = 'default' | 'ghost' | 'separated' | 'bordered';
export type AccordionSize = 'sm' | 'md' | 'lg';

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultExpanded?: string[];
  variant?: AccordionVariant;
  size?: AccordionSize;
  /** Heading level of the item titles, to fit the page's outline. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  className?: string;
  id?: string;
}
