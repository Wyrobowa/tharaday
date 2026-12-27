import type { Meta, StoryObj } from '@storybook/react-vite';

import { Bar, TokenList } from './TokenList.tsx';
import { coreTokens } from './tokens.ts';

const meta = {
  title: 'Foundations/Spacing',
  tags: ['autodocs'],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          'Distances between and inside things. The number in a space token counts steps of 4 pixels, so space-4 is 16 pixels.',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Space: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Use these for padding, margins and gaps. Box takes the same numbers in its spacing props.',
      },
    },
  },
  render: () => (
    <TokenList
      names={coreTokens.filter((name) => name.startsWith('--ds-space-'))}
      sample={(value) => <Bar width={value} />}
    />
  ),
};

export const ContentWidths: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The widest a block of content should get. The bars are drawn at one fifth of the real width.',
      },
    },
  },
  render: () => (
    <TokenList
      names={coreTokens.filter((name) => name.startsWith('--ds-content-width-'))}
      sample={(value) => <Bar width={`calc(${value} / 5)`} />}
    />
  ),
};
