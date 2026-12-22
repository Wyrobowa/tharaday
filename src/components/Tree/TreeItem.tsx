import classnames from 'classnames';
import type { FocusEvent, KeyboardEvent, MouseEvent } from 'react';
import { useRef, useState } from 'react';

import styles from './TreeItem.module.css';
import type { TreeItemProps } from './TreeItem.types.ts';

function focusTreeItem(item: HTMLElement) {
  const tree = item.closest('[role="tree"]');
  if (!tree) {
    return;
  }
  tree.querySelectorAll<HTMLElement>('[role="treeitem"]').forEach((el) => {
    el.tabIndex = -1;
  });
  item.tabIndex = 0;
  item.focus();
}

export const TreeItem = ({
  data,
  label,
  defaultExpanded,
  expandIcon,
  collapseIcon,
  isRoot,
  level,
  setSize,
  posInSet,
}: TreeItemProps) => {
  const [isExpanded, setIsExpanded] = useState(isRoot ? true : (defaultExpanded ?? false));
  const itemRef = useRef<HTMLDivElement>(null);

  const isObject = data !== null && typeof data === 'object';
  const hasChildren =
    isObject && (Array.isArray(data) ? data.length > 0 : Object.keys(data as object).length > 0);

  const childLevel = isRoot ? level : level + 1;

  const getChildren = (): { key: string; value: unknown }[] => {
    if (!isObject) {
      return [];
    }
    if (Array.isArray(data)) {
      return (data as unknown[]).map((v, i) => ({ key: String(i), value: v }));
    }

    return Object.entries(data as Record<string, unknown>).map(([k, v]) => ({ key: k, value: v }));
  };

  const children = getChildren();

  const handleClick = (e: MouseEvent) => {
    e.stopPropagation();
    if (hasChildren) {
      setIsExpanded((prev) => !prev);
    }
    if (itemRef.current) {
      focusTreeItem(itemRef.current);
    }
  };

  const handleFocus = (e: FocusEvent) => {
    e.stopPropagation();
    if (!itemRef.current) {
      return;
    }
    const tree = itemRef.current.closest('[role="tree"]');
    if (!tree) {
      return;
    }
    tree.querySelectorAll<HTMLElement>('[role="treeitem"]').forEach((el) => {
      el.tabIndex = -1;
    });
    itemRef.current.tabIndex = 0;
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (hasChildren) {
          setIsExpanded((prev) => !prev);
        }
        break;
      case 'ArrowRight':
        e.preventDefault();
        e.stopPropagation();
        if (hasChildren && !isExpanded) {
          setIsExpanded(true);
        } else if (hasChildren && isExpanded) {
          const firstChild = itemRef.current?.querySelector<HTMLElement>('[role="treeitem"]');
          if (firstChild) {
            focusTreeItem(firstChild);
          }
        }
        break;
      case 'ArrowLeft':
        e.preventDefault();
        e.stopPropagation();
        if (hasChildren && isExpanded) {
          setIsExpanded(false);
        } else {
          const parent = itemRef.current?.parentElement?.closest<HTMLElement>('[role="treeitem"]');
          if (parent) {
            focusTreeItem(parent);
          }
        }
        break;
    }
  };

  const defaultExpandIcon = (
    <svg
      width="10"
      height="10"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );

  const defaultCollapseIcon = (
    <svg
      width="10"
      height="10"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );

  const renderLeafContent = () => {
    if (data === undefined) {
      return <span className={styles.empty}>undefined</span>;
    }
    if (data === null) {
      return <span className={styles.empty}>null</span>;
    }
    if (typeof data !== 'object') {
      return <span className={styles.value}>{String(data)}</span>;
    }
    if (Array.isArray(data) && (data as unknown[]).length === 0) {
      return <span className={styles.empty}>[]</span>;
    }
    if (!Array.isArray(data) && Object.keys(data as object).length === 0) {
      return <span className={styles.empty}>{'{}'}</span>;
    }

    return null;
  };

  const childrenNodes = children.map((child, index) => (
    <TreeItem
      key={child.key}
      label={Array.isArray(data) ? undefined : child.key}
      data={child.value}
      defaultExpanded={defaultExpanded}
      expandIcon={expandIcon}
      collapseIcon={collapseIcon}
      level={childLevel}
      setSize={children.length}
      posInSet={index + 1}
    />
  ));

  if (isRoot) {
    return hasChildren ? <>{childrenNodes}</> : <>{renderLeafContent()}</>;
  }

  return (
    <div
      ref={itemRef}
      role="treeitem"
      aria-expanded={hasChildren ? isExpanded : undefined}
      aria-level={level}
      aria-setsize={setSize}
      aria-posinset={posInSet}
      tabIndex={-1}
      className={classnames(styles.item, hasChildren && styles.branch)}
      onClick={handleClick}
      onFocus={handleFocus}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.itemHeader}>
        <span className={styles.toggleIcon} aria-hidden="true">
          {hasChildren
            ? isExpanded
              ? (collapseIcon ?? defaultCollapseIcon)
              : (expandIcon ?? defaultExpandIcon)
            : null}
        </span>
        {label !== undefined && <span className={styles.key}>{label}:</span>}
        {!hasChildren && renderLeafContent()}
      </div>
      {hasChildren && isExpanded && (
        <div role="group" className={styles.childGroup}>
          {childrenNodes}
        </div>
      )}
    </div>
  );
};
