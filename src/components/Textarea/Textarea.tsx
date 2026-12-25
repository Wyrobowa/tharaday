import classnames from 'classnames';

import { useComponentId } from '../../hooks/useComponentId.ts';
import { mergeIds } from '../../utils/mergeIds.ts';
import styles from './Textarea.module.css';
import type { TextareaProps } from './Textarea.types.ts';

export const Textarea = ({
  size = 'md',
  error,
  label,
  helperText,
  fullWidth = false,
  className,
  id,
  rows = 4,
  'aria-describedby': describedBy,
  ...props
}: TextareaProps) => {
  const componentId = useComponentId('textarea', id);
  const helperId = helperText ? `${componentId}-help` : undefined;

  return (
    <div className={classnames(styles.wrapper, fullWidth && styles.fullWidth, className)}>
      {label && (
        <label htmlFor={componentId} className={styles.label}>
          {label}
        </label>
      )}
      <textarea
        id={componentId}
        rows={rows}
        className={classnames(styles.textareaRoot, styles[size], error && styles.error)}
        aria-describedby={mergeIds(describedBy, helperId)}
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
