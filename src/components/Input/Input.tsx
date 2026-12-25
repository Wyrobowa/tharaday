import classnames from 'classnames';
import { type ReactNode, useRef, useState } from 'react';

import { useComponentId } from '../../hooks/useComponentId.ts';
import {
  CloseIcon,
  EyeIcon,
  EyeOffIcon,
  MinusIcon,
  PlusIcon,
  SearchIcon,
} from '../../icons/icons.tsx';
import { mergeIds } from '../../utils/mergeIds.ts';
import { Button } from '../Button/Button.tsx';
import styles from './Input.module.css';
import type { InputProps, InputSize } from './Input.types.ts';

const buttonSize: Record<InputSize, 'xs' | 'sm'> = { sm: 'xs', md: 'xs', lg: 'sm' };

/** Sets the value the way a user would, so React's onChange fires for both controlled and uncontrolled inputs. */
const setNativeValue = (input: HTMLInputElement, value: string) => {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
  setter?.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
};

export const Input = ({
  size = 'md',
  error,
  label,
  helperText,
  fullWidth = false,
  className,
  id,
  type = 'text',
  disabled,
  readOnly,
  value,
  defaultValue,
  onChange,
  'aria-describedby': describedBy,
  ...props
}: InputProps) => {
  const componentId = useComponentId('input', id);
  const helperId = helperText ? `${componentId}-help` : undefined;
  const inputRef = useRef<HTMLInputElement>(null);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const isControlled = value !== undefined;
  const [uncontrolledFilled, setUncontrolledFilled] = useState(
    defaultValue !== undefined && String(defaultValue) !== ''
  );
  const filled = isControlled ? String(value) !== '' : uncontrolledFilled;
  const interactive = !disabled && !readOnly;

  const step = (direction: 1 | -1) => {
    const input = inputRef.current;
    if (!input) {
      return;
    }
    const previous = input.value;
    if (direction === 1) {
      input.stepUp();
    } else {
      input.stepDown();
    }
    const next = input.value;
    // stepUp/stepDown change the value behind React's back: restore it, then apply it as user input
    // so onChange fires.
    input.value = previous;
    setNativeValue(input, next);
  };

  let start: ReactNode = null;
  let end: ReactNode = null;

  if (type === 'search') {
    start = (
      <span className={styles.startIcon} aria-hidden="true">
        <SearchIcon />
      </span>
    );
    if (filled && interactive) {
      end = (
        <Button
          variant="subtle"
          size={buttonSize[size]}
          icon={<CloseIcon size={10} />}
          aria-label="Clear"
          onClick={() => {
            if (inputRef.current) {
              setNativeValue(inputRef.current, '');
              inputRef.current.focus();
            }
          }}
        />
      );
    }
  }

  if (type === 'password') {
    end = (
      <Button
        variant="subtle"
        size={buttonSize[size]}
        icon={passwordVisible ? <EyeOffIcon /> : <EyeIcon />}
        aria-label="Show password"
        aria-pressed={passwordVisible}
        disabled={disabled}
        onClick={() => setPasswordVisible((visible) => !visible)}
      />
    );
  }

  if (type === 'number') {
    end = (
      <span className={styles.stepper}>
        <Button
          variant="subtle"
          size={buttonSize[size]}
          icon={<MinusIcon />}
          aria-label="Decrease"
          tabIndex={-1}
          disabled={!interactive}
          onClick={() => step(-1)}
        />
        <Button
          variant="subtle"
          size={buttonSize[size]}
          icon={<PlusIcon />}
          aria-label="Increase"
          tabIndex={-1}
          disabled={!interactive}
          onClick={() => step(1)}
        />
      </span>
    );
  }

  const inputType = type === 'password' && passwordVisible ? 'text' : type;

  return (
    <div className={classnames(styles.wrapper, fullWidth && styles.fullWidth, className)}>
      {label && (
        <label htmlFor={componentId} className={styles.label}>
          {label}
        </label>
      )}
      <div className={styles.field}>
        {start}
        <input
          ref={inputRef}
          id={componentId}
          type={inputType}
          className={classnames(
            styles.inputRoot,
            styles[size],
            error && styles.error,
            start !== null && styles.hasStart,
            type === 'number' && styles.hasStepper,
            (type === 'password' || type === 'search') && styles.hasEnd
          )}
          aria-describedby={mergeIds(describedBy, helperId)}
          aria-invalid={error || undefined}
          disabled={disabled}
          readOnly={readOnly}
          value={value}
          defaultValue={defaultValue}
          onChange={(event) => {
            if (!isControlled) {
              setUncontrolledFilled(event.target.value !== '');
            }
            onChange?.(event);
          }}
          {...props}
        />
        {end && <span className={styles.end}>{end}</span>}
      </div>
      {helperText && (
        <span id={helperId} className={classnames(styles.helperText, error && styles.errorText)}>
          {helperText}
        </span>
      )}
    </div>
  );
};
