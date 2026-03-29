import classnames from 'classnames';

import styles from './Card.module.css';
import type {
  CardProps,
  CardHeaderProps,
  CardContentProps,
  CardFooterProps,
} from './Card.types.ts';

export const Card = ({
  padding = 'md',
  shadow = 'sm',
  bordered = true,
  borderColor,
  backgroundColor,
  className,
  children,
  ...props
}: CardProps) => {
  const paddingClass = {
    none: styles.pNone,
    sm: styles.pSm,
    md: styles.pMd,
    lg: styles.pLg,
  }[padding];

  const shadowClass = {
    none: styles.shadowNone,
    sm: styles.shadowSm,
    md: styles.shadowMd,
  }[shadow];

  return (
    <div
      className={classnames(
        styles.root,
        paddingClass,
        shadowClass,
        bordered && styles.bordered,
        borderColor && styles[`borderColor-${borderColor}`],
        backgroundColor && styles[`backgroundColor-${backgroundColor}`],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ title, subtitle, className, children, ...props }: CardHeaderProps) => (
  <div className={classnames(styles.header, className)} {...props}>
    {title && <h3 className={styles.title}>{title}</h3>}
    {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    {children}
  </div>
);

export const CardContent = ({ className, children, ...props }: CardContentProps) => (
  <div className={classnames(styles.content, className)} {...props}>
    {children}
  </div>
);

export const CardFooter = ({ className, children, ...props }: CardFooterProps) => (
  <div className={classnames(styles.footer, className)} {...props}>
    {children}
  </div>
);
