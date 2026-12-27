import type { ReactNode } from 'react';

export interface TabItem {
  /** Identifies the tab, e.g. for `activeId`. */
  id: string;
  /** What the tab says. */
  label: ReactNode;
  /** Shown when the tab is open. */
  content: ReactNode;
  /** Shows the tab, but it cannot be opened. */
  disabled?: boolean;
}

export interface TabsProps {
  /** Id of the outer element; generated when omitted. */
  id?: string;
  /** The tabs, in order. */
  items: TabItem[];
  /** Id of the tab open at the start, when you do not control it. The first one when omitted. */
  defaultActiveId?: string;
  /** Id of the open tab, when you control it. */
  activeId?: string;
  /** Called with the id of the newly opened tab. */
  onChange?: (id: string) => void;
  /** Extra class for the outer element. */
  className?: string;
  /** Underlined tabs or pills. */
  variant?: 'line' | 'pill';
  /** Names the set of tabs for screen readers. */
  'aria-label'?: string;
}
