import classnames from 'classnames';
import { useState } from 'react';

import { useComponentId } from '../../hooks/useComponentId.ts';
import styles from './SegmentedControl.module.css';
import type { SegmentedControlProps } from './SegmentedControl.types.ts';

/**
 * Picks one of a few options, shown side by side. Built on native radio
 * buttons, so arrow keys, form submission and screen readers work as for a
 * radio group.
 */
export const SegmentedControl = ({
  options,
  value,
  defaultValue,
  onChange,
  label,
  'aria-label': ariaLabel,
  name,
  size = 'md',
  disabled = false,
  fullWidth = false,
  className,
  id,
}: SegmentedControlProps) => {
  const componentId = useComponentId('segmented', id);
  const labelId = label ? `${componentId}-label` : undefined;
  const [internalValue, setInternalValue] = useState(defaultValue ?? options[0]?.value);
  const current = value ?? internalValue;

  return (
    <div className={classnames(styles.wrapper, fullWidth && styles.fullWidth, className)}>
      {label && (
        <span id={labelId} className={styles.label}>
          {label}
        </span>
      )}
      <div
        id={componentId}
        role="radiogroup"
        aria-labelledby={labelId}
        aria-label={labelId ? undefined : ariaLabel}
        aria-disabled={disabled || undefined}
        className={classnames(styles.group, styles[size])}
      >
        {options.map((option) => {
          const checked = option.value === current;
          const isDisabled = disabled || option.disabled;

          return (
            <label
              key={option.value}
              className={classnames(
                styles.segment,
                checked && styles.checked,
                isDisabled && styles.disabled
              )}
            >
              <input
                type="radio"
                className={styles.input}
                name={name ?? componentId}
                value={option.value}
                checked={checked}
                disabled={isDisabled}
                aria-label={option['aria-label']}
                onChange={() => {
                  if (value === undefined) {
                    setInternalValue(option.value);
                  }
                  onChange?.(option.value);
                }}
              />
              <span className={styles.content}>{option.label}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
};
