import type { Meta, StoryObj } from '@storybook/react';

import { Tooltip } from './Tooltip.tsx';
import { Button } from '../Button/Button.tsx';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Wraps any focusable trigger element and shows supplementary content on hover or focus. The tooltip element always stays in the DOM (CSS opacity toggle) so that \`aria-describedby\` references remain valid at all times.

**Usage**
Pass a single focusable element as \`children\`. The component clones it to inject \`aria-describedby\`, so the trigger does not need to be modified manually. Use short, non-essential text — tooltips are not a substitute for visible labels.

**Keyboard interaction**

| Key | Behaviour |
|-----|-----------|
| Focus trigger | Show tooltip after \`delay\` ms |
| Blur trigger | Hide tooltip immediately |
| \`Escape\` | Hide tooltip while trigger is focused |

**Positions:** \`top\` (default) · \`bottom\` · \`left\` · \`right\`

**Variants:** \`dark\` (default) · \`light\`
        `,
      },
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '200px',
          width: '100%',
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Top: Story = {
  args: {
    content: 'Tooltip content',
    children: <Button>Hover me</Button>,
    position: 'top',
  },
};

export const Bottom: Story = {
  args: {
    content: 'Tooltip content',
    children: <Button>Hover me</Button>,
    position: 'bottom',
  },
};

export const Left: Story = {
  args: {
    content: 'Tooltip content',
    children: <Button>Hover me</Button>,
    position: 'left',
  },
};

export const Right: Story = {
  args: {
    content: 'Tooltip content',
    children: <Button>Hover me</Button>,
    position: 'right',
  },
};

export const LightVariant: Story = {
  args: {
    content: 'Light Tooltip',
    children: <Button variant="subtle">Hover me (Light)</Button>,
    variant: 'light',
  },
};
