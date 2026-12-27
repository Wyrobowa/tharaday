import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../Button/Button.tsx';
import { EmptyState } from './EmptyState.tsx';

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="M16.5 16.5L21 21" strokeLinecap="round" />
  </svg>
);

const meta = {
  title: 'Components/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Fills the space when there is nothing to show yet. Say what is missing and offer a next step.',
      },
    },
  },
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'No results found',
    description: 'Try adjusting your search or filters.',
  },
};

export const WithIcon: Story = {
  args: {
    title: 'No results found',
    description: 'Try adjusting your search or filters.',
    icon: <SearchIcon />,
  },
};

export const WithAction: Story = {
  args: {
    title: 'No items yet',
    description: 'Get started by creating your first item.',
    icon: <SearchIcon />,
    action: <Button size="sm">Create item</Button>,
  },
};

export const Small: Story = {
  args: {
    title: 'Nothing here',
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    title: 'No results found',
    description: "Try adjusting your search or filters to find what you're looking for.",
    icon: <SearchIcon />,
    action: <Button>Reset filters</Button>,
    size: 'lg',
  },
};
