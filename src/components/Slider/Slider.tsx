import classnames from 'classnames';
import { useMemo, useState } from 'react';

import { useComponentId } from '../../hooks/useComponentId.ts';
import { Input } from '../Input/Input.tsx';
import styles from './Slider.module.css';
import type { SliderProps, SliderValue } from './Slider.types.ts';

const toNumber = (value: number | string | undefined, fallback: number): number => {
  if (value == null) {
    return fallback;
  }
  const parsed = typeof value === 'number' ? value : Number(value);

  return Number.isNaN(parsed) ? fallback : parsed;
};

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

const alignToStep = (
  value: number,
  min: number,
  max: number,
  step: number | 'any' | undefined
): number => {
  if (step == null || step === 'any' || step <= 0) {
    return clamp(value, min, max);
  }

  const steps = Math.round((value - min) / step);

  return clamp(min + steps * step, min, max);
};

const normalizeToPair = (
  value: SliderValue | undefined,
  min: number,
  max: number
): [number, number] => {
  if (Array.isArray(value)) {
    const left = clamp(toNumber(value[0], min), min, max);
    const right = clamp(toNumber(value[1], max), min, max);

    return left <= right ? [left, right] : [right, left];
  }

  const resolved = clamp(toNumber(value, min), min, max);

  return [resolved, resolved];
};

export const Slider = ({
  size = 'md',
  label,
  helperText,
  fullWidth = false,
  showValue = false,
  showInputs = false,
  className,
  id,
  value,
  defaultValue,
  onValueChange,
  ...props
}: SliderProps) => {
  const componentId = useComponentId('slider', id);
  const helperId = helperText ? `${componentId}-help` : undefined;
  const min = toNumber(props.min as number | string | undefined, 0);
  const max = toNumber(props.max as number | string | undefined, 100);
  const step =
    props.step === 'any' ? 'any' : toNumber(props.step as number | string | undefined, 1);
  const isDual = Array.isArray(value) || Array.isArray(defaultValue);

  const initialPair = useMemo(
    () => normalizeToPair(defaultValue, min, max),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [] // intentionally empty — seeds useState once on mount only
  );
  const [internalPair, setInternalPair] = useState<[number, number]>(initialPair);
  const resolvedPair = value != null ? normalizeToPair(value, min, max) : internalPair;
  const [startValue, endValue] = resolvedPair;

  const [lastSyncedStart, setLastSyncedStart] = useState(startValue);
  const [startInputValue, setStartInputValue] = useState(String(startValue));
  if (lastSyncedStart !== startValue) {
    setLastSyncedStart(startValue);
    setStartInputValue(String(startValue));
  }

  const [lastSyncedEnd, setLastSyncedEnd] = useState(endValue);
  const [endInputValue, setEndInputValue] = useState(String(endValue));
  if (lastSyncedEnd !== endValue) {
    setLastSyncedEnd(endValue);
    setEndInputValue(String(endValue));
  }
  const showValueText = isDual ? `${startValue} - ${endValue}` : String(startValue);
  const rangeSpan = Math.max(max - min, 1);
  const leftPercent = ((startValue - min) / rangeSpan) * 100;
  const rightPercent = ((endValue - min) / rangeSpan) * 100;

  const emitChange = (nextPair: [number, number]) => {
    if (value == null) {
      setInternalPair(nextPair);
    }
    onValueChange?.(isDual ? nextPair : nextPair[0]);
  };

  const commitStartInput = (rawValue: string) => {
    if (!rawValue.trim()) {
      return;
    }

    const parsed = Number(rawValue);

    if (Number.isNaN(parsed)) {
      return;
    }

    const next = alignToStep(parsed, min, isDual ? endValue : max, step);
    emitChange([next, endValue]);
  };

  const commitEndInput = (rawValue: string) => {
    if (!rawValue.trim()) {
      return;
    }

    const parsed = Number(rawValue);

    if (Number.isNaN(parsed)) {
      return;
    }

    const next = alignToStep(parsed, startValue, max, step);
    emitChange([startValue, next]);
  };

  return (
    <div className={classnames(styles.wrapper, fullWidth && styles.fullWidth, className)}>
      {(label || showValue) && (
        <div className={styles.header}>
          {label && (
            <label htmlFor={componentId} className={styles.label}>
              {label}
            </label>
          )}
          {showValue && <span className={styles.value}>{showValueText}</span>}
        </div>
      )}
      <div
        className={classnames(styles.sliderRoot, styles[size], props.disabled && styles.disabled)}
      >
        <div className={styles.track} />
        <div
          className={styles.activeTrack}
          style={{
            left: `${isDual ? leftPercent : 0}%`,
            width: `${isDual ? rightPercent - leftPercent : leftPercent}%`,
          }}
        />
        <input
          id={componentId}
          type="range"
          className={classnames(styles.inputRoot, isDual && styles.inputStart)}
          aria-describedby={helperId}
          aria-label={!label ? (isDual ? 'Slider minimum' : 'Slider') : undefined}
          aria-valuetext={showValue ? showValueText : undefined}
          {...props}
          min={min}
          max={max}
          step={step}
          value={startValue}
          onChange={(event) => {
            const next = alignToStep(toNumber(event.target.value, min), min, endValue, step);
            emitChange([next, endValue]);
          }}
        />
        {isDual && (
          <input
            id={`${componentId}-end`}
            type="range"
            className={classnames(styles.inputRoot, styles.inputEnd)}
            aria-describedby={helperId}
            aria-label={label ? `${label} maximum` : 'Slider maximum'}
            aria-valuetext={showValue ? showValueText : undefined}
            {...props}
            min={min}
            max={max}
            step={step}
            value={endValue}
            onChange={(event) => {
              const next = alignToStep(toNumber(event.target.value, max), startValue, max, step);
              emitChange([startValue, next]);
            }}
          />
        )}
      </div>
      {showInputs && (
        <div className={classnames(styles.inputsRow, !isDual && styles.singleInputRow)}>
          <Input
            type="number"
            inputMode="decimal"
            size={size}
            value={startInputValue}
            onChange={(event) => setStartInputValue(event.target.value)}
            min={min}
            max={isDual ? endValue : max}
            step={step}
            aria-label={
              label ? `${label} minimum input` : isDual ? 'Slider minimum input' : 'Slider input'
            }
            fullWidth
            onBlur={(event) => {
              commitStartInput(event.target.value);
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                commitStartInput(event.currentTarget.value);
              }
            }}
          />
          {isDual && <span className={styles.separator}>-</span>}
          {isDual && (
            <Input
              type="number"
              inputMode="decimal"
              size={size}
              value={endInputValue}
              onChange={(event) => setEndInputValue(event.target.value)}
              min={startValue}
              max={max}
              step={step}
              aria-label={label ? `${label} maximum input` : 'Slider maximum input'}
              fullWidth
              onBlur={(event) => {
                commitEndInput(event.target.value);
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  commitEndInput(event.currentTarget.value);
                }
              }}
            />
          )}
        </div>
      )}
      {helperText && (
        <span id={helperId} className={styles.helperText}>
          {helperText}
        </span>
      )}
    </div>
  );
};
