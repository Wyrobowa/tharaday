import classnames from 'classnames';
import { type KeyboardEvent, useEffect, useRef, useState } from 'react';

import { useClickOutside } from '../../hooks/useClickOutside.ts';
import { useComponentId } from '../../hooks/useComponentId.ts';
import { useKeepInView } from '../../hooks/useKeepInView.ts';
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from '../../icons/icons.tsx';
import { mergeIds } from '../../utils/mergeIds.ts';
import styles from './DatePicker.module.css';
import type { DatePickerProps } from './DatePicker.types.ts';

const DAYS_OF_WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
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

const startOfDay = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

const addDays = (date: Date, days: number): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

/** Same day in another month, or that month's last day if it is shorter. */
const addMonths = (date: Date, months: number): Date => {
  const lastDay = new Date(date.getFullYear(), date.getMonth() + months + 1, 0).getDate();

  return new Date(date.getFullYear(), date.getMonth() + months, Math.min(date.getDate(), lastDay));
};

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
  const [isOpen, setIsOpen] = useState(false);
  // The day the keyboard is on; the calendar shows its month.
  const [activeDate, setActiveDate] = useState(() => startOfDay(value ?? new Date()));
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const focusDay = useRef(false);
  const componentId = useComponentId('datepicker', id);
  const inputId = `${componentId}-input`;
  const labelId = label ? `${componentId}-label` : undefined;
  const valueId = `${componentId}-value`;
  const calendarId = `${componentId}-calendar`;
  const monthId = `${componentId}-month`;
  const viewYear = activeDate.getFullYear();
  const viewMonth = activeDate.getMonth();

  const isDisabledDate = (date: Date): boolean =>
    Boolean((min && date < startOfDay(min)) || (max && date > startOfDay(max)));

  const clampDate = (date: Date): Date => {
    if (min && date < startOfDay(min)) {
      return startOfDay(min);
    }
    if (max && date > startOfDay(max)) {
      return startOfDay(max);
    }

    return date;
  };

  const close = () => {
    // Focus inside the calendar would be lost with it.
    if (document.getElementById(calendarId)?.contains(document.activeElement)) {
      triggerRef.current?.focus();
    }
    setIsOpen(false);
  };

  useClickOutside(rootRef, close, isOpen);
  useKeepInView(calendarRef, isOpen);

  // After opening, or moving with the keyboard, focus follows the active day.
  useEffect(() => {
    if (isOpen && focusDay.current) {
      focusDay.current = false;
      gridRef.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
    }
  }, [isOpen, activeDate]);

  const toggle = () => {
    if (isOpen) {
      close();

      return;
    }
    focusDay.current = true;
    setActiveDate(clampDate(startOfDay(value ?? new Date())));
    setIsOpen(true);
  };

  const selectDate = (date: Date | null) => {
    onChange?.(date);
    close();
  };

  const handleGridKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const weekday = activeDate.getDay();
    const months = event.shiftKey ? 12 : 1;
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(activeDate, -1),
      ArrowRight: () => addDays(activeDate, 1),
      ArrowUp: () => addDays(activeDate, -7),
      ArrowDown: () => addDays(activeDate, 7),
      Home: () => addDays(activeDate, -weekday),
      End: () => addDays(activeDate, 6 - weekday),
      PageUp: () => addMonths(activeDate, -months),
      PageDown: () => addMonths(activeDate, months),
    };
    if (moves[event.key]) {
      event.preventDefault();
      focusDay.current = true;
      setActiveDate(clampDate(moves[event.key]()));
    }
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
  const weeks = Array.from({ length: cells.length / 7 }, (_, week) =>
    cells.slice(week * 7, week * 7 + 7)
  );

  return (
    <div
      ref={rootRef}
      className={classnames(styles.root, className)}
      onBlur={(event) => {
        // Tabbing past the calendar closes it.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      {label && (
        <label id={labelId} htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <button
        ref={triggerRef}
        type="button"
        id={inputId}
        // The label alone would hide the chosen date from screen readers.
        aria-labelledby={labelId && mergeIds(labelId, valueId)}
        className={classnames(styles.trigger, disabled && styles.disabled)}
        onClick={toggle}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={isOpen ? calendarId : undefined}
        disabled={disabled}
      >
        <span id={valueId} className={classnames(styles.triggerText, !value && styles.placeholder)}>
          {value ? formatDate(value) : placeholder}
        </span>
        <CalendarIcon size={14} className={styles.calendarIcon} />
      </button>

      {isOpen && (
        <div
          ref={calendarRef}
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
              onClick={() => setActiveDate(addMonths(activeDate, -1))}
              aria-label="Previous month"
            >
              <ChevronLeftIcon size={10} />
            </button>
            <span id={monthId} className={styles.monthYear} aria-live="polite">
              {MONTHS[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              className={styles.navButton}
              onClick={() => setActiveDate(addMonths(activeDate, 1))}
              aria-label="Next month"
            >
              <ChevronRightIcon size={10} />
            </button>
          </div>

          <div
            ref={gridRef}
            role="grid"
            aria-labelledby={monthId}
            className={styles.grid}
            onKeyDown={handleGridKeyDown}
          >
            <div role="row" className={styles.week}>
              {DAYS_OF_WEEK.map((day) => (
                <span key={day} role="columnheader" aria-label={day} className={styles.weekday}>
                  {day.slice(0, 2)}
                </span>
              ))}
            </div>
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} role="row" className={styles.week}>
                {week.map((date, dayIndex) => {
                  if (!date) {
                    return <span key={dayIndex} role="gridcell" className={styles.dayEmpty} />;
                  }
                  const selected = value ? isSameDay(date, value) : false;
                  const todayFlag = isToday(date);
                  const disabledFlag = isDisabledDate(date);

                  return (
                    <button
                      key={dayIndex}
                      type="button"
                      role="gridcell"
                      className={classnames(
                        styles.day,
                        selected && styles.daySelected,
                        todayFlag && !selected && styles.dayToday,
                        disabledFlag && styles.dayDisabled
                      )}
                      onClick={() => !disabledFlag && selectDate(date)}
                      aria-disabled={disabledFlag || undefined}
                      aria-selected={selected}
                      aria-current={todayFlag ? 'date' : undefined}
                      aria-label={date.toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                      tabIndex={isSameDay(date, activeDate) ? 0 : -1}
                    >
                      {date.getDate()}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          {value && (
            <div className={styles.calendarFooter}>
              <button type="button" className={styles.clearButton} onClick={() => selectDate(null)}>
                Clear
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
