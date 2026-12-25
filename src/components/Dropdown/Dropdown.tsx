import classnames from 'classnames';
import { type KeyboardEvent, useEffect, useRef, useState } from 'react';

import { useComponentId } from '../../hooks/useComponentId.ts';
import { CheckIcon, ChevronDownIcon } from '../../icons/icons.tsx';
import styles from './Dropdown.module.css';
import type { DropdownOption, DropdownProps, DropdownValue } from './Dropdown.types.ts';

const toArray = (value: DropdownValue | DropdownValue[] | undefined): DropdownValue[] => {
  if (value === undefined) {
    return [];
  }

  return Array.isArray(value) ? value : [value];
};

export const Dropdown = (props: DropdownProps) => {
  const {
    options,
    placeholder = 'Select an option',
    label,
    helperText,
    error,
    disabled,
    size = 'md',
    className,
    id,
    fullWidth = false,
    searchable = false,
    noResultsText = 'No results',
    'aria-label': ariaLabel,
  } = props;
  const multiple = props.multiple === true;

  const componentId = useComponentId('dropdown', id);
  const labelId = label ? `${componentId}-label` : undefined;
  const helperId = helperText ? `${componentId}-help` : undefined;
  const menuId = `${componentId}-menu`;

  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState<DropdownValue[]>(() =>
    toArray(props.defaultValue)
  );
  const [query, setQuery] = useState('');
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLButtonElement & HTMLInputElement>(null);

  const isControlled = props.value !== undefined;
  const selected = isControlled ? toArray(props.value) : internalValue;
  const selectedText = options
    .filter((option) => selected.includes(option.value))
    .map((option) => option.label)
    .join(', ');

  const trimmedQuery = query.trim().toLowerCase();
  const visibleOptions =
    searchable && trimmedQuery
      ? options.filter((option) => option.label.toLowerCase().includes(trimmedQuery))
      : options;
  const activeOptionId =
    isOpen && focusedIndex >= 0 && focusedIndex < visibleOptions.length
      ? `${componentId}-opt-${focusedIndex}`
      : undefined;

  const firstEnabled = (list: DropdownOption[] = visibleOptions) =>
    list.findIndex((option) => !option.disabled);

  const lastEnabled = () => {
    for (let index = visibleOptions.length - 1; index >= 0; index -= 1) {
      if (!visibleOptions[index].disabled) {
        return index;
      }
    }

    return -1;
  };

  const findNextEnabled = (from: number, direction: 1 | -1) => {
    for (
      let index = from + direction;
      index >= 0 && index < visibleOptions.length;
      index += direction
    ) {
      if (!visibleOptions[index].disabled) {
        return index;
      }
    }

    return from;
  };

  /** Where the highlight starts on opening: the (first) selected option, else the first enabled one. */
  const initialIndex = (list: DropdownOption[] = visibleOptions) => {
    const selectedIndex = list.findIndex(
      (option) => selected.includes(option.value) && !option.disabled
    );

    return selectedIndex >= 0 ? selectedIndex : firstEnabled(list);
  };

  const open = () => {
    if (disabled || isOpen) {
      return;
    }
    setIsOpen(true);
    setQuery('');
    setFocusedIndex(initialIndex(options));
  };

  const close = () => {
    setIsOpen(false);
    setFocusedIndex(-1);
    setQuery('');
  };

  const commit = (option: DropdownOption, index: number) => {
    if (option.disabled) {
      return;
    }

    if (props.multiple) {
      const next = selected.includes(option.value)
        ? selected.filter((value) => value !== option.value)
        : [...selected, option.value];
      if (!isControlled) {
        setInternalValue(next);
      }
      props.onChange?.(next);
      setFocusedIndex(index);
    } else {
      if (!isControlled) {
        setInternalValue([option.value]);
      }
      props.onChange?.(option.value);
      close();
    }
    fieldRef.current?.focus();
  };

  const selectOrOpen = () => {
    if (!isOpen) {
      open();
    } else if (focusedIndex >= 0 && focusedIndex < visibleOptions.length) {
      commit(visibleOptions[focusedIndex], focusedIndex);
    }
  };

  /** Jumps to the next option starting with the typed letter, as a native select does. */
  const typeAhead = (letter: string) => {
    const from = isOpen ? focusedIndex : initialIndex();
    const order = options.map((_, offset) => (from + 1 + offset) % options.length);
    const match = order.find(
      (index) => !options[index].disabled && options[index].label.toLowerCase().startsWith(letter)
    );
    if (match !== undefined) {
      setIsOpen(true);
      setFocusedIndex(match);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (disabled) {
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (isOpen) {
          setFocusedIndex((previous) => findNextEnabled(previous, 1));
        } else {
          open();
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (isOpen) {
          setFocusedIndex((previous) => findNextEnabled(previous, -1));
        } else {
          open();
        }
        break;
      case ' ':
        // In a search field a space is part of the search text.
        if (!searchable) {
          event.preventDefault();
          selectOrOpen();
        }
        break;
      case 'Enter':
        event.preventDefault();
        selectOrOpen();
        break;
      case 'Escape':
        if (isOpen) {
          event.preventDefault();
          close();
        }
        break;
      case 'Tab':
        if (isOpen) {
          close();
        }
        break;
      case 'Home':
      case 'End':
        // In a search field Home/End move the text cursor.
        if (isOpen && !searchable) {
          event.preventDefault();
          setFocusedIndex(event.key === 'Home' ? firstEnabled() : lastEnabled());
        }
        break;
      default:
        if (
          !searchable &&
          /^\S$/.test(event.key) &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.altKey
        ) {
          typeAhead(event.key.toLowerCase());
        }
        break;
    }
  };

  useEffect(() => {
    if (isOpen && focusedIndex >= 0) {
      document
        .getElementById(`${componentId}-opt-${focusedIndex}`)
        ?.scrollIntoView?.({ block: 'nearest' });
    }
  }, [focusedIndex, isOpen, componentId]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setFocusedIndex(-1);
        setQuery('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const comboboxProps = {
    id: componentId,
    role: 'combobox',
    // A combobox isn't named by its text, which is its value.
    'aria-label': label ? undefined : (ariaLabel ?? placeholder),
    'aria-expanded': isOpen,
    'aria-describedby': helperId,
    'aria-invalid': error || undefined,
    'aria-controls': isOpen ? menuId : undefined,
    'aria-activedescendant': activeOptionId,
    onKeyDown: handleKeyDown,
    disabled,
  };

  const chevron = (
    <span className={styles.icon} aria-hidden="true">
      <ChevronDownIcon size={12} />
    </span>
  );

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
        {searchable ? (
          <div
            className={classnames(
              styles.trigger,
              styles.searchField,
              isOpen && styles.isOpen,
              disabled && styles.triggerDisabled
            )}
            onClick={() => {
              if (!disabled) {
                fieldRef.current?.focus();
                open();
              }
            }}
          >
            <input
              {...comboboxProps}
              ref={fieldRef}
              type="text"
              aria-autocomplete="list"
              autoComplete="off"
              className={styles.searchInput}
              value={isOpen ? query : selectedText}
              placeholder={isOpen && selectedText ? selectedText : placeholder}
              onChange={(event) => {
                const nextQuery = event.target.value;
                const term = nextQuery.trim().toLowerCase();
                const matches = term
                  ? options.filter((option) => option.label.toLowerCase().includes(term))
                  : options;
                setQuery(nextQuery);
                setIsOpen(true);
                setFocusedIndex(term ? firstEnabled(matches) : initialIndex(matches));
              }}
            />
            {chevron}
          </div>
        ) : (
          <button
            {...comboboxProps}
            ref={fieldRef}
            type="button"
            className={classnames(styles.trigger, isOpen && styles.isOpen)}
            onClick={() => (isOpen ? close() : open())}
            aria-haspopup="listbox"
          >
            <span className={styles.selectedLabel}>{selectedText || placeholder}</span>
            {chevron}
          </button>
        )}

        {isOpen &&
          (visibleOptions.length > 0 ? (
            <ul
              id={menuId}
              className={styles.menu}
              role="listbox"
              aria-labelledby={labelId ?? componentId}
              aria-multiselectable={multiple || undefined}
            >
              {visibleOptions.map((option, index) => {
                const isSelected = selected.includes(option.value);

                return (
                  <li
                    key={option.value}
                    id={`${componentId}-opt-${index}`}
                    role="option"
                    aria-selected={isSelected}
                    aria-disabled={option.disabled || undefined}
                    className={classnames(
                      styles.option,
                      isSelected && styles.optionSelected,
                      index === focusedIndex && styles.optionFocused,
                      option.disabled && styles.optionDisabled
                    )}
                    // Keep focus in the field while clicking an option.
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => commit(option, index)}
                    onMouseEnter={() => !option.disabled && setFocusedIndex(index)}
                  >
                    {multiple && (
                      <span className={styles.check} aria-hidden="true">
                        {isSelected && <CheckIcon size={14} />}
                      </span>
                    )}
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
                    {!multiple && isSelected && (
                      <span
                        className={classnames(styles.check, styles.selectedMark)}
                        aria-hidden="true"
                      >
                        <CheckIcon size={14} />
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <div id={menuId} className={styles.menu} role="status">
              <p className={styles.noResults}>{noResultsText}</p>
            </div>
          ))}
      </div>
      {helperText && (
        <span id={helperId} className={classnames(styles.helperText, error && styles.errorText)}>
          {helperText}
        </span>
      )}
    </div>
  );
};
