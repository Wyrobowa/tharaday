import classnames from 'classnames';

import { useComponentId } from '../../hooks/useComponentId.ts';
import { mergeIds } from '../../utils/mergeIds.ts';
import styles from './Switch.module.css';
import type { SwitchProps } from './Switch.types.ts';

export const Switch = ({
  label,
  helperText,
  className,
  disabled,
  id,
  'aria-describedby': describedBy,
  ...props
}: SwitchProps) => {
  const componentId = useComponentId('switch', id);
  const helperId = helperText ? `${componentId}-help` : undefined;

  return (
    <div className={classnames(styles.wrapper, className)}>
      <label
        htmlFor={componentId}
        className={classnames(styles.container, disabled && styles.disabled)}
      >
        <input
          type="checkbox"
          id={componentId}
          role="switch"
          disabled={disabled}
          className={styles.input}
          aria-describedby={mergeIds(describedBy, helperId)}
          {...props}
        />
        <span className={styles.track}>
          <span className={styles.thumb} />
        </span>
        {label && <span className={styles.label}>{label}</span>}
      </label>
      {helperText && (
        <span id={helperId} className={styles.helperText}>
          {helperText}
        </span>
      )}
    </div>
  );
};
