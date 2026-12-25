import classnames from 'classnames';
import {
  Children,
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { Skeleton } from '../Skeleton/Skeleton.tsx';
import styles from './Table.module.css';
import type {
  TableBodyProps,
  TableCellProps,
  TableFooterProps,
  TableHeaderProps,
  TableHeadProps,
  TableProps,
  TableRowProps,
} from './Table.types.ts';

interface LoadingState {
  isLoading: boolean;
  rows: number;
  columns?: number;
}

const TableLoadingContext = createContext<LoadingState>({ isLoading: false, rows: 0 });

export const Table = ({
  children,
  className,
  striped,
  hoverable,
  dense,
  isLoading = false,
  loadingRows = 5,
  loadingColumns,
  loadingLabel = 'Loading',
  caption,
  ...props
}: TableProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);

  // A table wider than its container has to be reachable, to scroll it with the keyboard.
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || typeof ResizeObserver === 'undefined') {
      return;
    }
    const observer = new ResizeObserver(() =>
      setScrolls(wrapper.scrollWidth > wrapper.clientWidth)
    );
    observer.observe(wrapper);
    Array.from(wrapper.children).forEach((child) => observer.observe(child));

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={classnames(styles.wrapper, className)}
      {...(scrolls && {
        role: 'region',
        tabIndex: 0,
        'aria-label': caption ?? props['aria-label'] ?? 'Table',
      })}
    >
      <span role="status" className={styles.visuallyHidden}>
        {isLoading ? loadingLabel : ''}
      </span>
      <table
        className={classnames(
          styles.table,
          striped && styles.striped,
          hoverable && styles.hoverable,
          dense && styles.dense
        )}
        aria-busy={isLoading || undefined}
        {...props}
      >
        {caption && <caption className={styles.caption}>{caption}</caption>}
        <TableLoadingContext.Provider
          value={{ isLoading, rows: loadingRows, columns: loadingColumns }}
        >
          {children}
        </TableLoadingContext.Provider>
      </table>
    </div>
  );
};

export const TableHeader = ({ children, className, ...props }: TableHeaderProps) => (
  <thead className={classnames(styles.thead, className)} {...props}>
    {children}
  </thead>
);

// Varied widths so skeleton rows read as text, not a grid of bars.
const skeletonWidths = ['70%', '45%', '85%', '55%', '65%'];

export const TableBody = ({ children, className, ...props }: TableBodyProps) => {
  const loading = useContext(TableLoadingContext);
  const ref = useRef<HTMLTableSectionElement>(null);
  const [measuredColumns, setMeasuredColumns] = useState(1);
  const hasRows = Children.toArray(children).length > 0;
  const showSkeleton = loading.isLoading && !hasRows;

  useLayoutEffect(() => {
    if (!showSkeleton || loading.columns !== undefined) {
      return;
    }
    const headerRow = ref.current?.closest('table')?.querySelector('thead tr');
    setMeasuredColumns(Math.max(1, headerRow?.children.length ?? 1));
  }, [showSkeleton, loading.columns]);

  const columns = loading.columns ?? measuredColumns;

  return (
    <tbody
      ref={ref}
      className={classnames(
        styles.tbody,
        loading.isLoading && hasRows && styles.refreshing,
        className
      )}
      {...props}
    >
      {showSkeleton
        ? Array.from({ length: loading.rows }, (_, row) => (
            // Placeholders only; the status message tells screen readers.
            <tr key={row} className={styles.tr} aria-hidden="true" data-state="skeleton">
              {Array.from({ length: columns }, (_, column) => (
                <td key={column} className={styles.td}>
                  <Skeleton
                    variant="text"
                    width={skeletonWidths[(row + column) % skeletonWidths.length]}
                  />
                </td>
              ))}
            </tr>
          ))
        : children}
    </tbody>
  );
};

export const TableFooter = ({ children, className, ...props }: TableFooterProps) => (
  <tfoot className={classnames(styles.tfoot, className)} {...props}>
    {children}
  </tfoot>
);

export const TableRow = ({ children, className, ...props }: TableRowProps) => (
  <tr className={classnames(styles.tr, className)} {...props}>
    {children}
  </tr>
);

export const TableHead = ({ children, className, align, ...props }: TableHeadProps) => (
  <th
    scope="col"
    className={classnames(styles.th, align && styles[`align-${align}`], className)}
    {...props}
  >
    {children}
  </th>
);

export const TableCell = ({ children, className, align, ...props }: TableCellProps) => (
  <td className={classnames(styles.td, align && styles[`align-${align}`], className)} {...props}>
    {children}
  </td>
);
