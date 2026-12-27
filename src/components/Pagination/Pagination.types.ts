import type { ReactNode } from 'react';

import type { ButtonIntent, ButtonSize, ButtonVariant } from '../Button/Button.types.ts';

export interface PaginationLabels {
  /** Content of the First button. */
  first?: ReactNode;
  /** Content of the Last button. */
  last?: ReactNode;
  /** Content of the Next button. */
  next?: ReactNode;
  /** Content of the Previous button. */
  prev?: ReactNode;
}

export interface PaginationProps {
  /** Id of the outer element; generated when omitted. */
  id?: string;
  /** How many pages there are. With 0, nothing is shown. */
  count: number;
  /** Current page when you control it, counted from 1. */
  page?: number;
  /** Starting page when you do not control it. */
  defaultPage?: number;
  /** Called with the new page, whichever button was used. */
  onPageChange?: (page: number) => void;
  /** Also called when the First button is used. */
  onFirstClick?: (page: number) => void;
  /** Also called when the Last button is used. */
  onLastClick?: (page: number) => void;
  /** Also called when the Next button is used. */
  onNextClick?: (page: number) => void;
  /** Also called when the Previous button is used. */
  onPrevClick?: (page: number) => void;
  /** Page numbers shown on each side of the current one. */
  siblingCount?: number;
  /** Page numbers always shown at the start and at the end. */
  boundaryCount?: number;
  /** Shows the First and Last buttons. */
  showFirstLast?: boolean;
  /** Shows the Previous and Next buttons. */
  showPrevNext?: boolean;
  /** Shortens long lists with "…". When off, every page number is shown. */
  showEllipsis?: boolean;
  /** Turns off all the buttons. */
  disabled?: boolean;
  /** Size of the buttons. */
  size?: ButtonSize;
  /** Look of the buttons. */
  variant?: ButtonVariant;
  /** Color of the buttons. */
  intent?: ButtonIntent;
  /** Look of the current page. */
  activeVariant?: ButtonVariant;
  /** Color of the current page; same as `intent` when omitted. */
  activeIntent?: ButtonIntent;
  /** Replaces the text of the First, Previous, Next and Last buttons. */
  labels?: PaginationLabels;
  /** Names the navigation for screen readers. */
  ariaLabel?: string;
  /** Returns the text screen readers say for a page number. */
  getPageLabel?: (page: number, isCurrent: boolean) => string;
  /** Extra class for the outer element. */
  className?: string;
}
