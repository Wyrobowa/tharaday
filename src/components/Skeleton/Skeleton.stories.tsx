import type { Meta, StoryObj } from '@storybook/react-vite';

import { Box } from '../Box/Box.tsx';
import { Skeleton } from './Skeleton.tsx';

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Gray shapes in place of content that is still loading, so the page does not jump. Screen readers skip them.',
      },
    },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rectangular: Story = {
  args: {
    variant: 'rectangular',
    width: 300,
    height: 150,
  },
};

export const Circular: Story = {
  args: {
    variant: 'circular',
    width: 60,
    height: 60,
  },
};

export const Text: Story = {
  render: () => (
    <Box width="300px" maxWidth="100%">
      <Skeleton variant="text" width="100%" />
      <Skeleton variant="text" width="80%" />
      <Skeleton variant="text" width="60%" />
    </Box>
  ),
};

export const Combined: Story = {
  render: () => (
    <Box display="flex" gap={4} width="300px" maxWidth="100%">
      <Skeleton variant="circular" width={40} height={40} />
      <Box flex={1}>
        <Skeleton variant="text" width="100%" />
        <Skeleton variant="text" width="70%" />
      </Box>
    </Box>
  ),
};
