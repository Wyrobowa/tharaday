import classnames from 'classnames';

import { useComponentId } from '../../hooks/useComponentId.ts';
import styles from './Input.module.css';
import type { InputProps } from './Input.types.ts';

export const Input = ({
  size = 'md',
  error,
  label,
  helperText,
  fullWidth = false,
  className,
  id,
  ...props
}: InputProps) => {
  const componentId = useComponentId('input', id);
  const helperId = helperText ? `${componentId}-help` : undefined;

  return (
    <div className={classnames(styles.wrapper, fullWidth && styles.fullWidth, className)}>
      {label && (
        <label htmlFor={componentId} className={styles.label}>
          {label}
        </label>
      )}
      <input
        id={componentId}
        className={classnames(styles.inputRoot, styles[size], error && styles.error)}
        aria-describedby={helperId}
        aria-invalid={error || undefined}
        {...props}
      />
      {helperText && (
        <span id={helperId} className={classnames(styles.helperText, error && styles.errorText)}>
          {helperText}
        </span>
      )}
    </div>
  );
};
