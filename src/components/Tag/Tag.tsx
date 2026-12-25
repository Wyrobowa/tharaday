import classnames from 'classnames';

import { CloseIcon } from '../../icons/icons.tsx';
import styles from './Tag.module.css';
import type { TagProps } from './Tag.types.ts';

export const Tag = ({
  label,
  intent = 'neutral',
  size = 'md',
  onRemove,
  onClick,
  icon,
  disabled = false,
  className,
  ...props
}: TagProps) => {
  const isClickable = !!onClick && !disabled;

  const content = (
    <>
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className={styles.label}>{label}</span>
    </>
  );

  return (
    <span
      className={classnames(
        styles.root,
        styles[intent],
        styles[size],
        isClickable && styles.clickable,
        disabled && styles.disabled,
        className
      )}
      aria-disabled={disabled || undefined}
      {...props}
    >
      {/* A button beside the remove button, never around it. */}
      {isClickable ? (
        <button type="button" className={styles.action} onClick={() => onClick()}>
          {content}
        </button>
      ) : (
        content
      )}
      {onRemove && (
        <button
          type="button"
          className={styles.removeButton}
          onClick={() => onRemove()}
          aria-label={`Remove ${label}`}
          disabled={disabled}
          tabIndex={disabled ? -1 : 0}
        >
          <CloseIcon size={8} />
        </button>
      )}
    </span>
  );
};
