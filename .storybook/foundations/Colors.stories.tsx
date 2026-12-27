import type { Meta, StoryObj } from '@storybook/react-vite';

import { Swatch, TokenList } from './TokenList.tsx';
import { coreTokens, themeTokens } from './tokens.ts';

const meta = {
  title: 'Foundations/Colors',
  tags: ['autodocs'],
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          'Colors follow the theme chosen in the toolbar. Use these tokens instead of fixed colors, so your page works in every theme.',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const surfaces = /surface|skeleton|overlay/;
const text = /-text-/;
const borders = /-border-|-ring/;
const colors = [...themeTokens, ...coreTokens.filter((name) => name === '--ds-overlay')];

export const Surfaces: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Backgrounds: 0 is the page, 1 and 2 are areas on top of it. The overlay dims the page behind a Modal or Drawer.',
      },
    },
  },
  render: () => (
    <TokenList
      layout="grid"
      names={colors.filter((name) => surfaces.test(name))}
      sample={(value) => <Swatch style={{ background: value }} />}
    />
  ),
};

export const Text: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '1 is the main text color and 2 is for less important text. Use on-brand on top of a filled meaning color.',
      },
    },
  },
  render: () => (
    <TokenList
      layout="grid"
      names={colors.filter((name) => text.test(name))}
      sample={(value) => <Swatch style={{ background: value }} />}
    />
  ),
};

export const BordersAndFocus: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '1 and 2 are for decoration. Use control for the edges of fields and buttons, because it has enough contrast to be seen.',
      },
    },
  },
  render: () => (
    <TokenList
      layout="grid"
      names={colors.filter((name) => borders.test(name))}
      sample={(value) => <Swatch style={{ background: value }} />}
    />
  ),
};

export const Meanings: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Colors that say something: info, success, warning, danger and neutral. Never rely on the color alone; add words or an icon.',
      },
    },
  },
  render: () => (
    <TokenList
      layout="grid"
      names={colors.filter((name) => ![surfaces, text, borders].some((group) => group.test(name)))}
      sample={(value) => <Swatch style={{ background: value }} />}
    />
  ),
};
