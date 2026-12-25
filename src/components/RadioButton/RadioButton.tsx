import classnames from 'classnames';

import { useComponentId } from '../../hooks/useComponentId.ts';
import { mergeIds } from '../../utils/mergeIds.ts';
import styles from './RadioButton.module.css';
import type { RadioButtonProps } from './RadioButton.types.ts';

export const RadioButton = ({
  size = 'md',
  label,
  helperText,
  error,
  className,
  id,
  'aria-describedby': describedBy,
  ...props
}: RadioButtonProps) => {
  const componentId = useComponentId('radio', id);
  const helperId = helperText ? `${componentId}-help` : undefined;

  return (
    <div className={classnames(styles.wrapper, className)}>
      <label htmlFor={componentId} className={classnames(styles.label, styles[size])}>
        <div className={styles.inputWrapper}>
          <input
            type="radio"
            id={componentId}
            className={classnames(styles.radioRoot, styles[size], error && styles.error)}
            aria-describedby={mergeIds(describedBy, helperId)}
            aria-invalid={error || undefined}
            {...props}
          />
          <span className={styles.checkmark} />
        </div>
        {label && <span className={styles.labelText}>{label}</span>}
      </label>
      {helperText && (
        <span id={helperId} className={classnames(styles.helperText, error && styles.errorText)}>
          {helperText}
        </span>
      )}
    </div>
  );
};
