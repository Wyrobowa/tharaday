import classnames from 'classnames';
import { useState, useRef, useEffect, type KeyboardEvent } from 'react';

import { useComponentId } from '../../hooks/useComponentId.ts';

import styles from './Dropdown.module.css';
import type { DropdownProps, DropdownOption } from './Dropdown.types.ts';

export const Dropdown = ({
  options,
  value,
  defaultValue,
  onChange,
  placeholder = 'Select an option',
  label,
  helperText,
  error,
  disabled,
  size = 'md',
  className,
  id,
  fullWidth = false,
}: DropdownProps) => {
  const componentId = useComponentId('dropdown', id);
  const labelId = label ? `${componentId}-label` : undefined;
  const helperId = helperText ? `${componentId}-help` : undefined;

  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const currentValue = value !== undefined ? value : internalValue;
  const selectedOption = options.find((opt) => opt.value === currentValue);
  const activeOptionId = focusedIndex >= 0 ? `${componentId}-opt-${focusedIndex}` : undefined;

  const toggleDropdown = () => {
    if (!disabled) {
      const nextIsOpen = !isOpen;
      setIsOpen(nextIsOpen);

      if (nextIsOpen) {
        if (focusedIndex === -1) {
          const selectedIdx = options.findIndex((opt) => opt.value === currentValue);
          setFocusedIndex(selectedIdx >= 0 ? selectedIdx : 0);
        }
      } else {
        setFocusedIndex(-1);
      }
    }
  };

  const handleOptionClick = (option: DropdownOption, index: number) => {
    if (option.disabled) {
      return;
    }

    if (value === undefined) {
      setInternalValue(option.value);
    }

    onChange?.(option.value);
    setIsOpen(false);
    setFocusedIndex(index);
    triggerRef.current?.focus();
  };

  const findNextEnabled = (from: number, direction: 1 | -1): number => {
    let idx = from + direction;
    while (idx >= 0 && idx < options.length) {
      if (!options[idx].disabled) {
        return idx;
      }
      idx += direction;
    }

    return from;
  };

  const firstEnabled = () => {
    const idx = options.findIndex((opt) => !opt.disabled);

    return idx >= 0 ? idx : 0;
  };

  const lastEnabled = () => {
    let idx = options.length - 1;
    while (idx >= 0 && options[idx].disabled) {
      idx -= 1;
    }

    return idx >= 0 ? idx : options.length - 1;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) {
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setFocusedIndex(options.findIndex((opt) => opt.value === currentValue) || 0);
        } else {
          setFocusedIndex((prev) => findNextEnabled(prev, 1));
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setFocusedIndex(
            options.findIndex((opt) => opt.value === currentValue) || options.length - 1
          );
        } else {
          setFocusedIndex((prev) => findNextEnabled(prev, -1));
        }
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setFocusedIndex(options.findIndex((opt) => opt.value === currentValue) || 0);
        } else if (focusedIndex >= 0) {
          handleOptionClick(options[focusedIndex], focusedIndex);
        }
        break;
      case 'Escape':
        if (isOpen) {
          event.preventDefault();
          setIsOpen(false);
          setFocusedIndex(-1);
          triggerRef.current?.focus();
        }
        break;
      case 'Tab':
        if (isOpen) {
          setIsOpen(false);
          setFocusedIndex(-1);
        }
        break;
      case 'Home':
        if (isOpen) {
          event.preventDefault();
          setFocusedIndex(firstEnabled());
        }
        break;
      case 'End':
        if (isOpen) {
          event.preventDefault();
          setFocusedIndex(lastEnabled());
        }
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    if (isOpen && focusedIndex >= 0) {
      const element = document.getElementById(`${componentId}-opt-${focusedIndex}`);
      element?.scrollIntoView({ block: 'nearest' });
    }
  }, [focusedIndex, isOpen, componentId]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setFocusedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div
      className={classnames(
        styles.wrapper,
        styles[size],
        fullWidth && styles.fullWidth,
        error && styles.error,
        className
      )}
      ref={containerRef}
    >
      {label && (
        <label id={labelId} htmlFor={componentId} className={styles.label}>
          {label}
        </label>
      )}
      <div className={styles.container}>
        <button
          id={componentId}
          ref={triggerRef}
          type="button"
          className={classnames(styles.trigger, isOpen && styles.isOpen)}
          onClick={toggleDropdown}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-describedby={helperId}
          aria-invalid={error || undefined}
          aria-controls={isOpen ? `${componentId}-menu` : undefined}
          aria-activedescendant={isOpen ? activeOptionId : undefined}
        >
          <span className={styles.selectedLabel}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <span className={styles.icon} aria-hidden="true">
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.5 4.5L6 8L9.5 4.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>

        {isOpen && (
          <ul
            id={`${componentId}-menu`}
            className={styles.menu}
            role="listbox"
            aria-labelledby={labelId ?? componentId}
          >
            {options.map((option, index) => {
              const isSelected = option.value === currentValue;
              const isFocused = index === focusedIndex;

              return (
                <li
                  key={option.value}
                  id={`${componentId}-opt-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  className={classnames(
                    styles.option,
                    isSelected && styles.optionSelected,
                    isFocused && styles.optionFocused,
                    option.disabled && styles.optionDisabled
                  )}
                  onClick={() => handleOptionClick(option, index)}
                  onMouseEnter={() => !option.disabled && setFocusedIndex(index)}
                >
                  {option.icon && (
                    <span className={styles.optionIcon} aria-hidden="true">
                      {option.icon}
                    </span>
                  )}
                  <span className={styles.optionContent}>
                    <span className={styles.optionLabel}>{option.label}</span>
                    {option.description && (
                      <span className={styles.optionDescription}>{option.description}</span>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {helperText && (
        <span id={helperId} className={classnames(styles.helperText, error && styles.errorText)}>
          {helperText}
        </span>
      )}
    </div>
  );
};
