import classnames from 'classnames';
import { useState } from 'react';

import { useComponentId } from '../../hooks/useComponentId.ts';
import { StarIcon } from '../../icons/icons.tsx';
import styles from './Rating.module.css';
import type { RatingProps } from './Rating.types.ts';

const iconSize = { sm: 14, md: 20, lg: 28 };
const defaultValueText = (value: number, max: number) => `${value} of ${max}`;

/**
 * Star rating. Interactive ratings are native radio buttons (arrow keys,
 * forms and screen readers work as for a radio group); read-only ratings
 * are a single image with the score as its name.
 */
export const Rating = ({
  value,
  defaultValue = 0,
  onChange,
  max = 5,
  readOnly = false,
  disabled = false,
  label,
  'aria-label': ariaLabel,
  getValueText = defaultValueText,
  name,
  size = 'md',
  className,
  id,
}: RatingProps) => {
  const componentId = useComponentId('rating', id);
  const labelId = label ? `${componentId}-label` : undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [hovered, setHovered] = useState<number | null>(null);
  const current = value ?? internalValue;
  const shown = hovered ?? current;
  const stars = Array.from({ length: max }, (_, index) => index + 1);

  const star = (fill: number) => (
    <span className={styles.star} aria-hidden="true">
      <StarIcon size={iconSize[size]} className={styles.empty} />
      {fill > 0 && (
        <span className={styles.fill} style={{ width: `${fill * 100}%` }}>
          <StarIcon size={iconSize[size]} />
        </span>
      )}
    </span>
  );

  const labelElement = label && (
    <span id={labelId} className={styles.label}>
      {label}
    </span>
  );

  if (readOnly) {
    const text = getValueText(Math.round(current * 10) / 10, max);

    return (
      <div className={classnames(styles.wrapper, className)}>
        {labelElement}
        <span
          id={componentId}
          role="img"
          aria-label={label || ariaLabel ? `${label ?? ariaLabel}: ${text}` : text}
          className={classnames(styles.stars, styles.readOnly)}
        >
          {stars.map((position) => (
            <span key={position}>{star(Math.min(1, Math.max(0, current - position + 1)))}</span>
          ))}
        </span>
      </div>
    );
  }

  const choose = (next: number) => {
    if (value === undefined) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  return (
    <div className={classnames(styles.wrapper, className)}>
      {labelElement}
      <div
        id={componentId}
        role="radiogroup"
        aria-labelledby={labelId}
        aria-label={labelId ? undefined : ariaLabel}
        aria-disabled={disabled || undefined}
        className={classnames(styles.stars, disabled && styles.disabled)}
        onMouseLeave={() => setHovered(null)}
      >
        {stars.map((position) => (
          <label
            key={position}
            className={styles.choice}
            onMouseEnter={() => !disabled && setHovered(position)}
          >
            <input
              type="radio"
              className={styles.input}
              name={name ?? componentId}
              value={position}
              checked={position === current}
              disabled={disabled}
              aria-label={getValueText(position, max)}
              onChange={() => choose(position)}
            />
            {star(position <= shown ? 1 : 0)}
          </label>
        ))}
      </div>
    </div>
  );
};
