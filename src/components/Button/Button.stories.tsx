import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { CloseIcon, PlusIcon, SearchIcon } from '../../icons/icons.tsx';
import { Box } from '../Box/Box.tsx';
import { Button } from './Button.tsx';

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Starts an action, such as saving or opening a dialog. Use one `solid` button for the main action. To go to another page, use [Link](?path=/docs/components-link--docs).',
      },
    },
  },
  tags: ['autodocs'],
  args: { onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Solid: Story = {
  args: {
    variant: 'solid',
    children: 'Button',
  },
};

export const Subtle: Story = {
  args: {
    variant: 'subtle',
    children: 'Button',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Button',
  },
};

export const ExtraSmall: Story = {
  args: {
    size: 'xs',
    children: 'Button',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Button',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Button',
  },
};

export const ExtraLarge: Story = {
  args: {
    size: 'xl',
    children: 'Button',
  },
};

export const All: Story = {
  name: 'Gallery',
  render: () => (
    <Box display="flex" flexDirection="column" gap={8}>
      {(['solid', 'subtle', 'outline'] as const).map((variant) => (
        <Box key={variant} display="flex" flexDirection="column" gap={4}>
          <Box as="h3" margin={0} style={{ textTransform: 'capitalize' }}>
            {variant}
          </Box>
          <Box display="flex" flexWrap="wrap" gap={4}>
            {(['neutral', 'success', 'warning', 'danger', 'info'] as const).map((intent) => (
              <Box key={intent} display="flex" gap={2} alignItems="center" flexWrap="wrap">
                {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
                  <Button key={size} variant={variant} intent={intent} size={size}>
                    Button
                  </Button>
                ))}
              </Box>
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  ),
};

export const WithIcon: Story = {
  args: { children: 'Add item', icon: <PlusIcon />, variant: 'solid' },
};

export const IconOnly: Story = {
  render: () => (
    <Box display="flex" gap={3} alignItems="center" flexWrap="wrap">
      <Button icon={<CloseIcon />} aria-label="Close" size="xs" variant="subtle" />
      <Button icon={<SearchIcon />} aria-label="Search" size="sm" />
      <Button icon={<PlusIcon />} aria-label="Add" variant="solid" />
      <Button icon={<PlusIcon />} aria-label="Add" size="lg" variant="solid" intent="success" />
      <Button icon={<PlusIcon />} aria-label="Adding" variant="solid" isLoading />
    </Box>
  ),
};

export const Loading: Story = {
  args: { isLoading: true, children: 'Saving' },
};
