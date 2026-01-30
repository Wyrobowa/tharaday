import clsx from 'clsx';
import { useId, useState, useRef, useEffect } from 'react';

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
  const baseId = useId();
  const componentId = id ?? `ds-dropdown-${baseId}`;
  const helperId = helperText ? `${componentId}-help` : undefined;
  
  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentValue = value !== undefined ? value : internalValue;
  const selectedOption = options.find((opt) => opt.value === currentValue);

  const toggleDropdown = () => {
    if (!disabled) {
      setIsOpen((prev) => !prev);
    }
  };

  const handleOptionClick = (option: DropdownOption) => {
    if (option.disabled) {return;}
    
    if (value === undefined) {
      setInternalValue(option.value);
    }
    
    onChange?.(option.value);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div 
      className={clsx(
        styles.wrapper, 
        styles[size], 
        fullWidth && styles.fullWidth, 
        error && styles.error, 
        className
      )}
      ref={containerRef}
    >
      {label && (
        <label htmlFor={componentId} className={styles.label}>
          {label}
        </label>
      )}
      <div className={styles.container}>
        <button
          id={componentId}
          type="button"
          className={clsx(styles.trigger, isOpen && styles.isOpen)}
          onClick={toggleDropdown}
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-describedby={helperId}
          aria-invalid={error || undefined}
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
          <ul className={styles.menu} role="listbox" aria-labelledby={componentId}>
            {options.map((option) => {
              const isSelected = option.value === currentValue;
              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  className={clsx(
                    styles.option,
                    isSelected && styles.optionSelected,
                    option.disabled && styles.optionDisabled
                  )}
                  onClick={() => handleOptionClick(option)}
                >
                  <span className={styles.optionLabel}>{option.label}</span>
                  {option.description && (
                    <span className={styles.optionDescription}>{option.description}</span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {helperText && (
        <span id={helperId} className={clsx(styles.helperText, error && styles.errorText)}>
          {helperText}
        </span>
      )}
    </div>
  );
};
