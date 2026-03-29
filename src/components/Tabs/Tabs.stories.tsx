import type { Meta, StoryObj } from '@storybook/react-vite';

import { Tabs } from './Tabs.tsx';

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
A tab widget implementing the [ARIA Tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/). Supports controlled (\`activeId\` + \`onChange\`) and uncontrolled (\`defaultActiveId\`) modes. Individual tabs can be disabled. Two visual variants are available: \`line\` (default) and \`pill\`.

**Keyboard interaction**

Focus moves into the tab list on \`Tab\`. Arrow keys then navigate between tabs and automatically activate them (automatic activation pattern).

| Key | Behaviour |
|-----|-----------|
| \`ArrowRight\` / \`ArrowDown\` | Move to and activate next enabled tab (wraps) |
| \`ArrowLeft\` / \`ArrowUp\` | Move to and activate previous enabled tab (wraps) |
| \`Home\` | Move to and activate first enabled tab |
| \`End\` | Move to and activate last enabled tab |
| \`Tab\` | Move focus from tab list into the active tab panel |
        `,
      },
    },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = [
  { id: 'account', label: 'Account', content: 'Account settings and information.' },
  { id: 'password', label: 'Password', content: 'Change your password and security settings.' },
  {
    id: 'notifications',
    label: 'Notifications',
    content: 'Manage your email and push notifications.',
  },
];

export const Line: Story = {
  args: {
    variant: 'line',
    items,
  },
};

export const Pill: Story = {
  args: {
    variant: 'pill',
    items,
  },
};

export const WithDisabled: Story = {
  args: {
    items: [
      ...items,
      { id: 'billing', label: 'Billing', content: 'Billing history and methods.', disabled: true },
    ],
  },
};
