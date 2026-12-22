import classnames from 'classnames';
import type { KeyboardEvent } from 'react';
import { useEffect, useRef } from 'react';

import styles from './Tree.module.css';
import type { TreeProps } from './Tree.types.ts';
import { TreeItem } from './TreeItem.tsx';

export const Tree = ({
  data,
  className,
  defaultExpanded,
  expandIcon,
  collapseIcon,
  ...props
}: TreeProps) => {
  const treeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const first = treeRef.current?.querySelector<HTMLElement>('[role="treeitem"]');
    if (first) {
      first.tabIndex = 0;
    }
  }, []);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const tree = treeRef.current;
    if (!tree) {
      return;
    }
    const items = Array.from(tree.querySelectorAll<HTMLElement>('[role="treeitem"]'));
    if (items.length === 0) {
      return;
    }
    const current = items.find((el) => el.tabIndex === 0) ?? items[0];
    const idx = items.indexOf(current);

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (idx < items.length - 1) {
          current.tabIndex = -1;
          items[idx + 1].tabIndex = 0;
          items[idx + 1].focus();
        }
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (idx > 0) {
          current.tabIndex = -1;
          items[idx - 1].tabIndex = 0;
          items[idx - 1].focus();
        }
        break;
      case 'Home':
        e.preventDefault();
        current.tabIndex = -1;
        items[0].tabIndex = 0;
        items[0].focus();
        break;
      case 'End':
        e.preventDefault();
        current.tabIndex = -1;
        items[items.length - 1].tabIndex = 0;
        items[items.length - 1].focus();
        break;
    }
  };

  return (
    <div
      ref={treeRef}
      role="tree"
      className={classnames(styles.root, className)}
      onKeyDown={handleKeyDown}
      {...props}
    >
      <TreeItem
        data={data}
        defaultExpanded={defaultExpanded}
        expandIcon={expandIcon}
        collapseIcon={collapseIcon}
        isRoot
        level={1}
        setSize={1}
        posInSet={1}
      />
    </div>
  );
};

Tree.Item = TreeItem;
