import classnames from 'classnames';
import { Children, Fragment, isValidElement } from 'react';

import styles from './Breadcrumbs.module.css';
import type { BreadcrumbsProps, BreadcrumbItemProps } from './Breadcrumbs.types.ts';

export const BreadcrumbItem = ({
  href,
  isCurrent,
  children,
  className,
  ...props
}: BreadcrumbItemProps) => {
  const Component = href && !isCurrent ? 'a' : 'span';

  return (
    <li className={styles.item}>
      <Component
        href={href}
        className={classnames(styles.link, isCurrent && styles.current, className)}
        aria-current={isCurrent ? 'page' : undefined}
        {...props}
      >
        {children}
      </Component>
    </li>
  );
};

export const Breadcrumbs = ({
  children,
  separator = '/',
  className,
  ...props
}: BreadcrumbsProps) => {
  const items = Children.toArray(children);

  return (
    <nav aria-label="Breadcrumbs" className={classnames(styles.root, className)} {...props}>
      <ol className={styles.list}>
        {items.map((item, index) => (
          <Fragment key={isValidElement(item) ? item.key : index}>
            {item}
            {index < items.length - 1 && (
              <li className={styles.separator} aria-hidden="true">
                {separator}
              </li>
            )}
          </Fragment>
        ))}
      </ol>
    </nav>
  );
};
