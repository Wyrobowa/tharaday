import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Button } from '../Button/Button.tsx';
import { Menu } from './Menu.tsx';
import type { MenuItem } from './Menu.types.ts';

const setup = (overrides: { items?: MenuItem[]; onSelect?: (id: string) => void } = {}) => {
  const onEdit = vi.fn();
  const onSelect = overrides.onSelect ?? vi.fn();
  const items: MenuItem[] = overrides.items ?? [
    { id: 'edit', label: 'Edit', onSelect: onEdit, hint: '⌘E' },
    { id: 'duplicate', label: 'Duplicate' },
    { id: 'archive', label: 'Archive', disabled: true },
    { type: 'separator' },
    { id: 'delete', label: 'Delete', intent: 'danger' },
  ];
  render(
    <>
      <Menu trigger={<Button>Actions</Button>} items={items} onSelect={onSelect} />
      <button type="button">After</button>
    </>
  );

  return { onEdit, onSelect, trigger: screen.getByRole('button', { name: 'Actions' }) };
};

const openMenu = () => screen.getByRole('menu', { name: 'Actions' });

describe('Menu', () => {
  it('makes the trigger a closed menu button', () => {
    const { trigger } = setup();
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('opens on click and focuses the first item', async () => {
    const { trigger } = setup();
    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('aria-controls', openMenu().id);
    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();
  });

  it('renders items, a separator and disabled state', async () => {
    const { trigger } = setup();
    await userEvent.click(trigger);
    expect(screen.getAllByRole('menuitem')).toHaveLength(4);
    expect(screen.getByRole('separator')).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Archive' })).toHaveAttribute(
      'aria-disabled',
      'true'
    );
  });

  it('runs the item and onSelect on click, then closes and refocuses the trigger', async () => {
    const { trigger, onEdit, onSelect } = setup();
    await userEvent.click(trigger);
    await userEvent.click(screen.getByRole('menuitem', { name: 'Edit' }));
    expect(onEdit).toHaveBeenCalledOnce();
    expect(onSelect).toHaveBeenCalledWith('edit');
    expect(screen.queryByRole('menu')).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it('ignores disabled items', async () => {
    const { trigger, onSelect } = setup();
    await userEvent.click(trigger);
    await userEvent.click(screen.getByRole('menuitem', { name: 'Archive' }));
    expect(onSelect).not.toHaveBeenCalled();
    expect(openMenu()).toBeInTheDocument();
  });

  it('opens with ArrowDown on the first item and ArrowUp on the last', async () => {
    const { trigger } = setup();
    trigger.focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await userEvent.keyboard('{ArrowUp}');
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
  });

  it('opens with Enter and Space', async () => {
    const { trigger } = setup();
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    expect(openMenu()).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await userEvent.keyboard(' ');
    expect(openMenu()).toBeInTheDocument();
  });

  it('moves with the arrow keys, skipping disabled items and wrapping', async () => {
    const { trigger } = setup();
    await userEvent.click(trigger);
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}');
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
  });

  it('jumps with Home, End and the first letter', async () => {
    const { trigger } = setup();
    await userEvent.click(trigger);
    await userEvent.keyboard('{End}');
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
    await userEvent.keyboard('{Home}');
    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();
    await userEvent.keyboard('d');
    expect(screen.getByRole('menuitem', { name: 'Duplicate' })).toHaveFocus();
    await userEvent.keyboard('d');
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
  });

  it('chooses with Enter', async () => {
    const { trigger, onSelect } = setup();
    await userEvent.click(trigger);
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(onSelect).toHaveBeenCalledWith('duplicate');
    expect(trigger).toHaveFocus();
  });

  it('closes on Escape and returns focus to the trigger', async () => {
    const { trigger } = setup();
    await userEvent.click(trigger);
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it('closes on Tab and moves on', async () => {
    const { trigger } = setup();
    await userEvent.click(trigger);
    await userEvent.tab();
    expect(screen.queryByRole('menu')).toBeNull();
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
  });

  it('keeps items out of the tab order', async () => {
    setup();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Actions' })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(screen.getByRole('button', { name: 'Actions' })).toHaveFocus();
  });

  it('closes on a click outside', async () => {
    const { trigger } = setup();
    await userEvent.click(trigger);
    await userEvent.click(document.body);
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('keeps the trigger’s own handlers', async () => {
    const onClick = vi.fn();
    render(
      <Menu
        trigger={<Button onClick={onClick}>Actions</Button>}
        items={[{ id: 'a', label: 'A' }]}
      />
    );
    await userEvent.click(screen.getByRole('button', { name: 'Actions' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('can be controlled', async () => {
    const onOpenChange = vi.fn();
    render(
      <Menu
        trigger={<Button>Actions</Button>}
        items={[{ id: 'a', label: 'A' }]}
        isOpen
        onOpenChange={onOpenChange}
      />
    );
    expect(screen.getByRole('menu', { name: 'Actions' })).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole('menu', { name: 'Actions' })).toBeInTheDocument();
  });
});
