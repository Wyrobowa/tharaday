import type { Meta, StoryObj } from '@storybook/react-vite';

import { Box } from '../components/Box/Box.tsx';
import { Text } from '../components/Text/Text.tsx';
import * as icons from './icons.tsx';

const meta = {
  title: 'Foundations/Icons',
  component: icons.CloseIcon,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'number' },
    strokeWidth: { control: { type: 'range', min: 1, max: 3, step: 0.25 } },
  },
  args: { size: 24, strokeWidth: 1.5 },
} satisfies Meta<typeof icons.CloseIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Gallery: Story = {
  render: (args) => (
    <div
      style={{
        display: 'grid',
        gap: 'var(--ds-space-4)',
        gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
      }}
    >
      {Object.entries(icons).map(([name, Icon]) => (
        <Box
          key={name}
          display="flex"
          flexDirection="column"
          alignItems="center"
          gap={2}
          padding={3}
        >
          <Icon {...args} />
          <Text variant="body-sm" color="subtle">
            {name}
          </Text>
        </Box>
      ))}
    </div>
  ),
};

export const Labelled: Story = {
  args: { title: 'Close' },
};
