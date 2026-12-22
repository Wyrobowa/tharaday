import type {
  HTMLAttributes,
  TableHTMLAttributes,
  TdHTMLAttributes,
  ThHTMLAttributes,
} from 'react';

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  className?: string;
  striped?: boolean;
  hoverable?: boolean;
  dense?: boolean;
  /**
   * Marks the table busy. An empty TableBody shows skeleton rows (first load);
   * a TableBody with rows is dimmed instead (refreshing).
   */
  isLoading?: boolean;
  /** Skeleton rows on first load. */
  loadingRows?: number;
  /** Skeleton columns; counted from the header row when omitted. */
  loadingColumns?: number;
  /** Announced to screen readers while loading. */
  loadingLabel?: string;
  caption?: string;
}

export type TableHeaderProps = HTMLAttributes<HTMLTableSectionElement>;

export type TableBodyProps = HTMLAttributes<HTMLTableSectionElement>;

export type TableFooterProps = HTMLAttributes<HTMLTableSectionElement>;

export type TableRowProps = HTMLAttributes<HTMLTableRowElement>;

export interface TableHeadProps extends ThHTMLAttributes<HTMLTableCellElement> {
  align?: 'left' | 'center' | 'right' | 'justify' | 'char';
}

export interface TableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  align?: 'left' | 'center' | 'right' | 'justify' | 'char';
}
