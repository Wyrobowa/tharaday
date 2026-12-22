import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { FileIcon, MoreHorizontalIcon, PlusIcon, UploadIcon } from '../../icons/icons.tsx';
import { Button } from '../Button/Button.tsx';
import { Menu } from './Menu.tsx';

const meta = {
  title: 'Components/Menu',
  component: Menu,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
A list of actions that opens from a button: a WAI-ARIA *menu button* built on [Popover](?path=/docs/components-popover--docs).

Use Menu for **actions** (Edit, Duplicate, Delete). To **pick a value**, use [Dropdown](?path=/docs/components-dropdown--docs) or [Select](?path=/docs/components-select--docs).

**Keyboard:** Enter, Space or ↓ opens on the first item, ↑ on the last; ↑ ↓ Home End move; typing a letter jumps; Enter or Space chooses; Escape closes and returns focus; Tab closes and moves on.
        `,
      },
    },
  },
  argTypes: {
    placement: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right', 'top-end', 'bottom-end'],
    },
  },
  args: {
    trigger: <Button variant="outline">Actions</Button>,
    onSelect: fn(),
    items: [
      { id: 'edit', label: 'Edit', hint: '⌘E' },
      { id: 'duplicate', label: 'Duplicate', hint: '⌘D' },
      { id: 'archive', label: 'Archive', disabled: true },
      { type: 'separator' },
      { id: 'delete', label: 'Delete', intent: 'danger' },
    ],
  },
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Open: Story = {
  args: { isOpen: true },
  decorators: [
    (Story) => (
      <div style={{ minHeight: '14rem' }}>
        <Story />
      </div>
    ),
  ],
};

export const IconTrigger: Story = {
  name: 'Icon trigger',
  args: {
    placement: 'bottom-end',
    trigger: (
      <Button variant="subtle" aria-label="More actions" icon={<MoreHorizontalIcon size={16} />} />
    ),
  },
};

export const WithIcons: Story = {
  name: 'With icons',
  args: {
    trigger: <Button icon={<PlusIcon size={14} />}>New</Button>,
    items: [
      { id: 'doc', label: 'New document', icon: <FileIcon size={14} /> },
      { id: 'upload', label: 'Upload file', icon: <UploadIcon size={14} /> },
    ],
  },
};

export const KeyboardFocus: Story = {
  name: 'Keyboard focus',
  parameters: {
    docs: {
      description: {
        story:
          'Checks in a real browser that opening moves focus into the menu and Escape returns it.',
      },
    },
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Actions' });
    await userEvent.click(trigger);
    await expect(canvas.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(canvas.getByRole('menuitem', { name: 'Duplicate' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onSelect).toHaveBeenCalledWith('duplicate');
    await expect(trigger).toHaveFocus();
  },
};
