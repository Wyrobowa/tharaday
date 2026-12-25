import classnames from 'classnames';

import styles from './Button.module.css';
import type { ButtonProps } from './Button.types.ts';

export const Button = ({
  type = 'button',
  size = 'md',
  variant = 'outline',
  intent = 'neutral',
  fullWidth = false,
  isLoading = false,
  icon,
  className,
  children,
  disabled,
  onClick,
  ...props
}: ButtonProps) => {
  const iconOnly = Boolean(icon) && (children === undefined || children === null);

  return (
    <button
      type={type}
      className={classnames(
        styles.root,
        styles[size],
        styles[variant],
        styles[intent],
        fullWidth && styles.fullWidth,
        isLoading && styles.loading,
        iconOnly && styles.iconOnly,
        className
      )}
      disabled={disabled}
      // Not `disabled` while loading: that would drop keyboard focus from the button.
      aria-disabled={isLoading || undefined}
      aria-busy={isLoading || undefined}
      {...props}
      onClick={isLoading ? (event) => event.preventDefault() : onClick}
    >
      {isLoading && (
        <svg className={styles.spinner} viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle
            cx="8"
            cy="8"
            r="6"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="28"
            strokeDashoffset="10"
          />
        </svg>
      )}
      {icon && !(iconOnly && isLoading) && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </button>
  );
};
