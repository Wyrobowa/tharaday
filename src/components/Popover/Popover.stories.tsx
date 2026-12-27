import type { Meta, StoryObj } from '@storybook/react-vite';

import { Box } from '../Box/Box.tsx';
import { Button } from '../Button/Button.tsx';
import { Text } from '../Text/Text.tsx';
import { Popover } from './Popover.tsx';

const meta = {
  title: 'Components/Popover',
  component: Popover,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Extra content that opens next to a button when it is clicked. Escape or a click outside closes it. For a list of actions, use [Menu](?path=/docs/components-menu--docs); for a short hint, use [Tooltip](?path=/docs/components-tooltip--docs).',
      },
    },
  },
  argTypes: {
    placement: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right', 'top-end', 'bottom-end'],
    },
  },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    trigger: <Button size="sm">Open popover</Button>,
    children: (
      <Box display="flex" flexDirection="column" gap={2}>
        <Text variant="body-sm" weight="medium">
          Popover title
        </Text>
        <Text variant="body-sm" color="subtle">
          This is some popover content.
        </Text>
      </Box>
    ),
  },
};

export const Top: Story = {
  args: {
    trigger: <Button size="sm">Above</Button>,
    placement: 'top',
    children: <Text variant="body-sm">Placed above the trigger.</Text>,
  },
};

export const Right: Story = {
  args: {
    trigger: <Button size="sm">Right</Button>,
    placement: 'right',
    children: <Text variant="body-sm">Placed to the right.</Text>,
  },
};

export const WithActions: Story = {
  args: {
    trigger: <Button size="sm">Options</Button>,
    children: (
      <Box display="flex" flexDirection="column" gap={2}>
        <Button variant="subtle" fullWidth>
          Edit
        </Button>
        <Button variant="subtle" intent="danger" fullWidth>
          Delete
        </Button>
      </Box>
    ),
  },
};
