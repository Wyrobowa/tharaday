import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { Box } from '../Box/Box.tsx';
import { Notification } from './Notification.tsx';

const meta = {
  title: 'Components/Notification',
  component: Notification,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A message that stays on the page until it is closed or no longer true. For one that goes away by itself, use [Toast](?path=/docs/components-toast--docs).',
      },
    },
  },
  argTypes: {
    intent: {
      control: 'select',
      options: ['neutral', 'success', 'warning', 'danger', 'info'],
    },
  },
  args: {
    onClose: fn(),
  },
} satisfies Meta<typeof Notification>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {
  args: {
    intent: 'info',
    title: 'Update Available',
    children: 'A new version of the software is available for download.',
  },
};

export const Success: Story = {
  args: {
    intent: 'success',
    title: 'Success!',
    children: 'Your profile has been updated successfully.',
  },
};

export const Warning: Story = {
  args: {
    intent: 'warning',
    title: 'Storage almost full',
    children: 'You have used 90% of your available storage space.',
  },
};

export const Danger: Story = {
  args: {
    intent: 'danger',
    title: 'Error',
    children: 'An error occurred while saving your changes. Please try again.',
  },
};

export const Neutral: Story = {
  args: {
    intent: 'neutral',
    children: 'This is a simple notification message without a title.',
  },
};

export const All: Story = {
  args: {
    children: '',
  },
  render: () => (
    <Box display="flex" flexDirection="column" gap={4} width="500px" maxWidth="100%">
      {(['neutral', 'success', 'warning', 'danger', 'info'] as const).map((intent) => (
        <Notification key={intent} intent={intent} title={intent.toUpperCase()}>
          This is a {intent} notification with title and description.
        </Notification>
      ))}
      <Notification intent="info">This is a notification without a title.</Notification>
    </Box>
  ),
};
