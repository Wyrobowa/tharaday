import classnames from 'classnames';

import { useComponentId } from '../../hooks/useComponentId.ts';
import { mergeIds } from '../../utils/mergeIds.ts';
import styles from './Select.module.css';
import type { SelectProps } from './Select.types.ts';

export const Select = ({
  size = 'md',
  error,
  label,
  helperText,
  fullWidth = false,
  className,
  id,
  options,
  children,
  'aria-describedby': describedBy,
  ...props
}: SelectProps) => {
  const componentId = useComponentId('select', id);
  const helperId = helperText ? `${componentId}-help` : undefined;

  return (
    <div className={classnames(styles.wrapper, fullWidth && styles.fullWidth, className)}>
      {label && (
        <label htmlFor={componentId} className={styles.label}>
          {label}
        </label>
      )}
      <select
        id={componentId}
        className={classnames(styles.selectRoot, styles[size], error && styles.error)}
        aria-describedby={mergeIds(describedBy, helperId)}
        aria-invalid={error || undefined}
        {...props}
      >
        {options
          ? options.map((option) => (
              <option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>
            ))
          : children}
      </select>
      {helperText && (
        <span id={helperId} className={classnames(styles.helperText, error && styles.errorText)}>
          {helperText}
        </span>
      )}
    </div>
  );
};
