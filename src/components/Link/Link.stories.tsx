import type { Meta, StoryObj } from '@storybook/react-vite';

import { Box } from '../Box/Box.tsx';
import { Text } from '../Text/Text.tsx';
import { Link } from './Link.tsx';

const meta = {
  title: 'Components/Link',
  component: Link,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
A styled anchor. \`inline\` (default) is underlined, for links inside text; \`standalone\` is underlined on hover, for links on their own.

\`external\` opens a new tab with \`rel="noopener noreferrer"\`, adds an icon and tells screen readers. Use \`as\` for a router link: \`<Link as={RouterLink} to="/home">\`.

For actions that don't go anywhere, use a [Button](?path=/docs/components-button--docs).
        `,
      },
    },
  },
  argTypes: {
    variant: { control: 'select', options: ['inline', 'standalone'] },
  },
  args: {
    href: '#',
    children: 'Read the docs',
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InText: Story = {
  name: 'In text',
  render: () => (
    <Text variant="body-md" style={{ maxWidth: '28rem' }}>
      Tharaday is published on npm. See the <Link href="#">installation guide</Link> to get started,
      or browse the{' '}
      <Link href="https://github.com/Wyrobowa/tharaday" external>
        source on GitHub
      </Link>
      .
    </Text>
  ),
};

export const Standalone: Story = {
  args: { variant: 'standalone', children: 'View all components' },
};

export const External: Story = {
  args: { href: 'https://github.com/Wyrobowa/tharaday', external: true, children: 'GitHub' },
};

export const Variants: Story = {
  render: () => (
    <Box display="flex" gap={6}>
      <Link href="#">Inline</Link>
      <Link href="#" variant="standalone">
        Standalone
      </Link>
      <Link href="https://example.com" external>
        External
      </Link>
    </Box>
  ),
};
