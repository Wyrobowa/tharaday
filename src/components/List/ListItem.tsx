import classnames from 'classnames';

import styles from './ListItem.module.css';
import type { ListItemProps } from './ListItem.types.ts';

export const ListItem = ({ children, icon, className, ...props }: ListItemProps) => {
  return (
    <li className={classnames(styles.item, className)} {...props}>
      {icon && <span className={styles.iconWrapper}>{icon}</span>}
      <div className={styles.content}>{children}</div>
    </li>
  );
};
