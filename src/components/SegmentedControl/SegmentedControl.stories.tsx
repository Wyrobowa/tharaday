import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { MenuIcon, MoreHorizontalIcon } from '../../icons/icons.tsx';
import { Box } from '../Box/Box.tsx';
import { SegmentedControl } from './SegmentedControl.tsx';

const meta = {
  title: 'Components/SegmentedControl',
  component: SegmentedControl,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Picks one of a few options shown side by side — a radio group that looks like a toggle. Same look as [Tabs](?path=/docs/components-tabs--docs) \`pill\`, but it **chooses a value** instead of switching panels.

Use it for 2–5 short options. For more, use [Select](?path=/docs/components-select--docs) or [Dropdown](?path=/docs/components-dropdown--docs).

**Keyboard:** Tab to the chosen option; arrow keys choose the next or previous one.
        `,
      },
    },
  },
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
  args: {
    label: 'View',
    onChange: fn(),
    options: [
      { value: 'day', label: 'Day' },
      { value: 'week', label: 'Week' },
      { value: 'month', label: 'Month' },
    ],
  },
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <Box display="flex" flexDirection="column" gap={4}>
      <SegmentedControl {...args} size="sm" label="Small" />
      <SegmentedControl {...args} size="md" label="Medium" />
      <SegmentedControl {...args} size="lg" label="Large" />
    </Box>
  ),
};

export const IconOnly: Story = {
  name: 'Icon only',
  args: {
    label: undefined,
    'aria-label': 'Layout',
    options: [
      { value: 'list', label: <MenuIcon size={16} />, 'aria-label': 'List' },
      { value: 'cards', label: <MoreHorizontalIcon size={16} />, 'aria-label': 'Cards' },
    ],
  },
};

export const Disabled: Story = {
  args: {
    options: [
      { value: 'day', label: 'Day' },
      { value: 'week', label: 'Week' },
      { value: 'year', label: 'Year', disabled: true },
    ],
  },
};

export const FullWidth: Story = {
  name: 'Full width',
  args: { fullWidth: true },
  decorators: [
    (Story) => (
      <div style={{ width: '24rem', maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
};
