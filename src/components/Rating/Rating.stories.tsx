import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { Box } from '../Box/Box.tsx';
import { Rating } from './Rating.tsx';

const meta = {
  title: 'Components/Rating',
  component: Rating,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
A star rating. Interactive ratings are a radio group — Tab to it, arrow keys change the score, and it submits with a form. \`readOnly\` shows a score (half stars too) as one image named like "Average: 4.5 of 5".
        `,
      },
    },
  },
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
  args: {
    label: 'Your rating',
    defaultValue: 3,
    onChange: fn(),
  },
} satisfies Meta<typeof Rating>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ReadOnly: Story = {
  name: 'Read only',
  args: { readOnly: true, value: 4.5, label: 'Average' },
};

export const Sizes: Story = {
  render: (args) => (
    <Box display="flex" flexDirection="column" gap={4}>
      <Rating {...args} size="sm" label="Small" />
      <Rating {...args} size="md" label="Medium" />
      <Rating {...args} size="lg" label="Large" />
    </Box>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const TenStars: Story = {
  name: 'Out of 10',
  args: { max: 10, defaultValue: 7, size: 'sm' },
};
