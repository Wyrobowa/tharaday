import classnames from 'classnames';

import styles from './Table.module.css';
import type {
  TableProps,
  TableHeaderProps,
  TableBodyProps,
  TableFooterProps,
  TableRowProps,
  TableHeadProps,
  TableCellProps,
} from './Table.types.ts';

export const Table = ({
  children,
  className,
  striped,
  hoverable,
  dense,
  isLoading,
  caption,
  ...props
}: TableProps) => {
  return (
    <div className={classnames(styles.wrapper, isLoading && styles.loading, className)}>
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
        {children}
      </table>
    </div>
  );
};

export const TableHeader = ({ children, className, ...props }: TableHeaderProps) => (
  <thead className={classnames(styles.thead, className)} {...props}>
    {children}
  </thead>
);

export const TableBody = ({ children, className, ...props }: TableBodyProps) => (
  <tbody className={classnames(styles.tbody, className)} {...props}>
    {children}
  </tbody>
);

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
  <th className={classnames(styles.th, align && styles[`align-${align}`], className)} {...props}>
    {children}
  </th>
);

export const TableCell = ({ children, className, align, ...props }: TableCellProps) => (
  <td className={classnames(styles.td, align && styles[`align-${align}`], className)} {...props}>
    {children}
  </td>
);
