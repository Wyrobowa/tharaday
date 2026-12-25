import classnames from 'classnames';

import styles from './Card.module.css';
import type {
  CardContentProps,
  CardFooterProps,
  CardHeaderProps,
  CardProps,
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

export const CardHeader = ({
  title,
  titleAs: Title = 'h3',
  subtitle,
  className,
  children,
  ...props
}: CardHeaderProps) => (
  <div className={classnames(styles.header, className)} {...props}>
    {title && <Title className={styles.title}>{title}</Title>}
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
