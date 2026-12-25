import classnames from 'classnames';

import { useComponentId } from '../../hooks/useComponentId.ts';
import { mergeIds } from '../../utils/mergeIds.ts';
import styles from './Checkbox.module.css';
import type { CheckboxProps } from './Checkbox.types.ts';

export const Checkbox = ({
  label,
  error,
  helperText,
  className,
  disabled,
  id,
  'aria-describedby': describedBy,
  ...props
}: CheckboxProps) => {
  const componentId = useComponentId('checkbox', id);
  const helperId = helperText ? `${componentId}-help` : undefined;

  return (
    <div className={classnames(styles.wrapper, className)}>
      <label
        htmlFor={componentId}
        className={classnames(styles.container, disabled && styles.disabled, error && styles.error)}
      >
        <input
          type="checkbox"
          id={componentId}
          disabled={disabled}
          className={styles.input}
          aria-describedby={mergeIds(describedBy, helperId)}
          aria-invalid={error || undefined}
          {...props}
        />
        <span className={styles.control}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.checkmark}
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
        {label && <span className={styles.label}>{label}</span>}
      </label>
      {helperText && (
        <span id={helperId} className={classnames(styles.helperText, error && styles.errorText)}>
          {helperText}
        </span>
      )}
    </div>
  );
};
