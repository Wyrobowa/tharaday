import classnames from 'classnames';
import type { KeyboardEvent } from 'react';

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

  const handleKeyDown = (e: KeyboardEvent<HTMLSpanElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick?.();
    }
  };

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
      onClick={isClickable ? onClick : undefined}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      aria-disabled={disabled || undefined}
      onKeyDown={isClickable ? handleKeyDown : undefined}
      {...props}
    >
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className={styles.label}>{label}</span>
      {onRemove && (
        <button
          type="button"
          className={styles.removeButton}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          aria-label={`Remove ${label}`}
          disabled={disabled}
          tabIndex={disabled ? -1 : 0}
        >
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
            <path
              d="M1 1L7 7M7 1L1 7"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}
    </span>
  );
};
