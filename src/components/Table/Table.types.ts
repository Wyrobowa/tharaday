import type {
  HTMLAttributes,
  TableHTMLAttributes,
  TdHTMLAttributes,
  ThHTMLAttributes,
} from 'react';

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  /** Extra class for the outer element. */
  className?: string;
  /** Shades every other row. */
  striped?: boolean;
  /** Highlights the row under the pointer. */
  hoverable?: boolean;
  /** Less space in the cells. */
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
  /** Title of the table; also names it for screen readers. */
  caption?: string;
}

export type TableHeaderProps = HTMLAttributes<HTMLTableSectionElement>;

export type TableBodyProps = HTMLAttributes<HTMLTableSectionElement>;

export type TableFooterProps = HTMLAttributes<HTMLTableSectionElement>;

export type TableRowProps = HTMLAttributes<HTMLTableRowElement>;

export interface TableHeadProps extends ThHTMLAttributes<HTMLTableCellElement> {
  /** Lines up the text in the cell. */
  align?: 'left' | 'center' | 'right' | 'justify' | 'char';
}

export interface TableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  /** Lines up the text in the cell. */
  align?: 'left' | 'center' | 'right' | 'justify' | 'char';
}
