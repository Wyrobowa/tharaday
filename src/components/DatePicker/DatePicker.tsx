import classnames from 'classnames';
import { useEffect, useRef, useState } from 'react';

import { useComponentId } from '../../hooks/useComponentId.ts';
import styles from './DatePicker.module.css';
import type { DatePickerProps } from './DatePicker.types.ts';

const DAYS_OF_WEEK = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const formatDate = (date: Date): string =>
  date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

const isSameDay = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const isToday = (date: Date): boolean => isSameDay(date, new Date());

export const DatePicker = ({
  value,
  onChange,
  placeholder = 'Select date',
  disabled = false,
  min,
  max,
  id,
  label,
  className,
}: DatePickerProps) => {
  const today = new Date();
  const [isOpen, setIsOpen] = useState(false);
  const [viewYear, setViewYear] = useState((value ?? today).getFullYear());
  const [viewMonth, setViewMonth] = useState((value ?? today).getMonth());
  const rootRef = useRef<HTMLDivElement>(null);
  const componentId = useComponentId('datepicker', id);
  const inputId = `${componentId}-input`;
  const calendarId = `${componentId}-calendar`;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleClickOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const open = () => {
    if (disabled) {
      return;
    }
    if (value) {
      setViewYear(value.getFullYear());
      setViewMonth(value.getMonth());
    }
    setIsOpen(true);
  };

  const selectDate = (date: Date) => {
    onChange?.(date);
    setIsOpen(false);
  };

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const isDisabledDate = (date: Date): boolean => {
    const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    if (min) {
      const minOnly = new Date(min.getFullYear(), min.getMonth(), min.getDate());
      if (dateOnly < minOnly) {
        return true;
      }
    }
    if (max) {
      const maxOnly = new Date(max.getFullYear(), max.getMonth(), max.getDate());
      if (dateOnly > maxOnly) {
        return true;
      }
    }
    return false;
  };

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();

  const cells: Array<Date | null> = [
    ...Array<null>(firstDayOfMonth).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(viewYear, viewMonth, i + 1)),
  ];
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  return (
    <div ref={rootRef} className={classnames(styles.root, className)}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <button
        type="button"
        id={inputId}
        className={classnames(styles.trigger, disabled && styles.disabled)}
        onClick={open}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={calendarId}
        disabled={disabled}
      >
        <span className={classnames(styles.triggerText, !value && styles.placeholder)}>
          {value ? formatDate(value) : placeholder}
        </span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
          className={styles.calendarIcon}
        >
          <rect
            x="1"
            y="2"
            width="12"
            height="11"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M1 5.5H13" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4.5 1V3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M9.5 1V3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      {isOpen && (
        <div
          id={calendarId}
          role="dialog"
          aria-label="Date picker calendar"
          aria-modal="false"
          className={styles.calendar}
        >
          <div className={styles.calendarHeader}>
            <button
              type="button"
              className={styles.navButton}
              onClick={prevMonth}
              aria-label="Previous month"
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <path
                  d="M6.5 2L3.5 5L6.5 8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <span className={styles.monthYear}>
              {MONTHS[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              className={styles.navButton}
              onClick={nextMonth}
              aria-label="Next month"
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <path
                  d="M3.5 2L6.5 5L3.5 8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <div className={styles.weekdays} aria-hidden="true">
            {DAYS_OF_WEEK.map((d) => (
              <span key={d} className={styles.weekday}>
                {d}
              </span>
            ))}
          </div>

          <div className={styles.days}>
            {cells.map((date, i) => {
              if (!date) {
                return <span key={`empty-${i}`} className={styles.dayEmpty} aria-hidden="true" />;
              }
              const selected = value ? isSameDay(date, value) : false;
              const todayFlag = isToday(date);
              const disabledFlag = isDisabledDate(date);
              return (
                <button
                  key={date.toISOString()}
                  type="button"
                  className={classnames(
                    styles.day,
                    selected && styles.daySelected,
                    todayFlag && !selected && styles.dayToday,
                    disabledFlag && styles.dayDisabled
                  )}
                  onClick={() => !disabledFlag && selectDate(date)}
                  disabled={disabledFlag}
                  aria-selected={selected}
                  aria-label={date.toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                  tabIndex={disabledFlag ? -1 : 0}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>

          {value && (
            <div className={styles.calendarFooter}>
              <button
                type="button"
                className={styles.clearButton}
                onClick={() => {
                  onChange?.(null);
                  setIsOpen(false);
                }}
              >
                Clear
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
