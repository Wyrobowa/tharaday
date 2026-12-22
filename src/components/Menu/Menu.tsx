import classnames from 'classnames';
import {
  cloneElement,
  type KeyboardEvent,
  type ReactElement,
  useEffect,
  useRef,
  useState,
} from 'react';

import { useComponentId } from '../../hooks/useComponentId.ts';
import { Popover } from '../Popover/Popover.tsx';
import styles from './Menu.module.css';
import type { MenuAction, MenuItem, MenuProps } from './Menu.types.ts';

const isAction = (item: MenuItem): item is MenuAction => !('type' in item);

/** An actions menu (WAI-ARIA menu button) built on Popover. */
export const Menu = ({
  trigger,
  items,
  onSelect,
  placement = 'bottom',
  isOpen: controlledOpen,
  onOpenChange,
  className,
  id,
}: MenuProps) => {
  const componentId = useComponentId('menu', id);
  const triggerId = `${componentId}-trigger`;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const isOpen = controlledOpen ?? uncontrolledOpen;
  // Which enabled action gets focus when the menu opens: first or last.
  const [focusOnOpen, setFocusOnOpen] = useState<'first' | 'last'>('first');
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  const actions = items.filter(isAction);
  const enabledIndexes = actions.flatMap((action, index) => (action.disabled ? [] : [index]));

  const setOpen = (next: boolean) => {
    if (controlledOpen === undefined) {
      setUncontrolledOpen(next);
    }
    onOpenChange?.(next);
  };

  const focusTrigger = () => document.getElementById(triggerId)?.focus();

  const closeAndReturnFocus = () => {
    setOpen(false);
    focusTrigger();
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const target = focusOnOpen === 'first' ? enabledIndexes[0] : enabledIndexes.at(-1);
    if (target !== undefined) {
      itemRefs.current[target]?.focus();
    }
    // Only when it opens, not on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const choose = (action: MenuAction) => {
    if (action.disabled) {
      return;
    }
    action.onSelect?.();
    onSelect?.(action.id);
    closeAndReturnFocus();
  };

  const moveFocus = (from: number, to: 'next' | 'previous' | 'first' | 'last') => {
    if (enabledIndexes.length === 0) {
      return;
    }
    const position = enabledIndexes.indexOf(from);
    const count = enabledIndexes.length;
    const nextPosition = {
      next: (position + 1) % count,
      previous: (position - 1 + count) % count,
      first: 0,
      last: count - 1,
    }[to];
    itemRefs.current[enabledIndexes[nextPosition]]?.focus();
  };

  const handleItemKeyDown = (event: KeyboardEvent<HTMLLIElement>, index: number) => {
    const keyMoves: Record<string, 'next' | 'previous' | 'first' | 'last'> = {
      ArrowDown: 'next',
      ArrowUp: 'previous',
      Home: 'first',
      End: 'last',
    };

    if (keyMoves[event.key]) {
      event.preventDefault();
      moveFocus(index, keyMoves[event.key]);

      return;
    }

    switch (event.key) {
      case 'Enter':
      case ' ':
        event.preventDefault();
        choose(actions[index]);
        break;
      case 'Escape':
        event.preventDefault();
        closeAndReturnFocus();
        break;
      case 'Tab':
        setOpen(false);
        break;
      default:
        // Type-ahead: jump to the next item starting with the typed letter.
        if (event.key.length === 1 && /\S/.test(event.key)) {
          const letter = event.key.toLowerCase();
          const ordered = [
            ...enabledIndexes.filter((i) => i > index),
            ...enabledIndexes.filter((i) => i <= index),
          ];
          const match = ordered.find((i) => actions[i].label.toLowerCase().startsWith(letter));
          if (match !== undefined) {
            itemRefs.current[match]?.focus();
          }
        }
        break;
    }
  };

  const triggerProps = trigger.props as {
    onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
  };
  const menuTrigger = cloneElement(trigger as ReactElement<Record<string, unknown>>, {
    id: triggerId,
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      triggerProps.onKeyDown?.(event);
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        setFocusOnOpen(event.key === 'ArrowDown' ? 'first' : 'last');
        setOpen(true);
      }
    },
    onClick: (event: React.MouseEvent<HTMLElement>) => {
      (trigger.props as { onClick?: (event: React.MouseEvent<HTMLElement>) => void }).onClick?.(
        event
      );
      setFocusOnOpen('first');
    },
  });

  return (
    <Popover
      id={componentId}
      role="menu"
      trigger={menuTrigger}
      placement={placement}
      isOpen={isOpen}
      onOpenChange={setOpen}
      className={className}
      contentClassName={styles.menu}
      labelledBy={triggerId}
    >
      <ul className={styles.list} role="none">
        {items.map((item, position) => {
          if (!isAction(item)) {
            return (
              <li key={`separator-${position}`} role="separator" className={styles.separator} />
            );
          }
          const index = actions.indexOf(item);

          return (
            <li
              key={item.id}
              ref={(element) => {
                itemRefs.current[index] = element;
              }}
              role="menuitem"
              tabIndex={-1}
              aria-disabled={item.disabled || undefined}
              data-intent={item.intent ?? 'neutral'}
              className={classnames(styles.item, item.disabled && styles.disabled)}
              onClick={() => choose(item)}
              onKeyDown={(event) => handleItemKeyDown(event, index)}
              onMouseEnter={(event) => !item.disabled && event.currentTarget.focus()}
            >
              {item.icon && (
                <span className={styles.icon} aria-hidden="true">
                  {item.icon}
                </span>
              )}
              <span className={styles.label}>{item.label}</span>
              {item.hint && (
                <span className={styles.hint} aria-hidden="true">
                  {item.hint}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </Popover>
  );
};
