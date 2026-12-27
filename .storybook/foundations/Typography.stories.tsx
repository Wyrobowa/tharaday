import type { Meta, StoryObj } from '@storybook/react-vite';

import { TokenList } from './TokenList.tsx';
import { coreTokens } from './tokens.ts';

const meta = {
  title: 'Foundations/Typography',
  tags: ['autodocs'],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          'Sizes use rem, so they follow the font size set in the browser. For ready-made text styles, use the Text component.',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const sample = 'Thales and Faraday';
const paragraph =
  'Thales and Faraday are two cats. One likes boxes, the other likes warm laptops, and both like to sit on the keyboard while someone is typing.';
const named = (prefix: string) => coreTokens.filter((name) => name.startsWith(prefix));

export const Families: Story = {
  parameters: {
    docs: { description: { story: 'The base family uses the font of the reader’s own device.' } },
  },
  render: () => (
    <TokenList
      names={named('--ds-font-family')}
      sample={(value) => <span style={{ fontFamily: value }}>{sample}</span>}
    />
  ),
};

export const Sizes: Story = {
  parameters: { docs: { description: { story: 'From small labels to page titles.' } } },
  render: () => (
    <TokenList
      names={named('--ds-font-size')}
      sample={(value) => <span style={{ fontSize: value }}>{sample}</span>}
    />
  ),
};

export const Weights: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Not every device font has all four weights, so medium and semibold can look alike.',
      },
    },
  },
  render: () => (
    <TokenList
      names={named('--ds-font-weight')}
      sample={(value) => <span style={{ fontWeight: value }}>{sample}</span>}
    />
  ),
};

export const LineHeights: Story = {
  parameters: {
    docs: { description: { story: 'Tight is for headings and base is for reading.' } },
  },
  render: () => (
    <TokenList
      names={named('--ds-line-height')}
      sample={(value) => (
        <p style={{ margin: 0, maxWidth: '24rem', lineHeight: value }}>{paragraph}</p>
      )}
    />
  ),
};
