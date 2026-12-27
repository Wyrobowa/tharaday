import type { Meta, StoryObj } from '@storybook/react-vite';

import { Box } from '../Box/Box.tsx';
import { Tag } from './Tag.tsx';

const meta = {
  title: 'Components/Tag',
  component: Tag,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A small label that can be clicked or removed, such as a chosen filter. For a plain status, use [Badge](?path=/docs/components-badge--docs).',
      },
    },
  },
  argTypes: {
    intent: { control: 'select', options: ['neutral', 'success', 'warning', 'danger', 'info'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: 'Design' },
};

export const Dismissible: Story = {
  args: { label: 'React', onRemove: () => {} },
};

export const Clickable: Story = {
  args: { label: 'Clickable', onClick: () => {} },
};

export const WithIcon: Story = {
  args: {
    label: 'With icon',
    icon: (
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
        <circle cx="5" cy="5" r="4" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
};

export const Disabled: Story = {
  args: { label: 'Disabled', onRemove: () => {}, disabled: true },
};

export const Gallery: Story = {
  name: 'Gallery',
  args: { label: '' },
  render: () => (
    <Box display="flex" flexDirection="column" gap={6}>
      {(['neutral', 'success', 'warning', 'danger', 'info'] as const).map((intent) => (
        <Box key={intent} display="flex" gap={3} alignItems="center">
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <Tag key={size} label={intent} intent={intent} size={size} onRemove={() => {}} />
          ))}
        </Box>
      ))}
    </Box>
  ),
};
