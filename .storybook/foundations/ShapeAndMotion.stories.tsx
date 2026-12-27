import type { Meta, StoryObj } from '@storybook/react-vite';
import classnames from 'classnames';
import { useState } from 'react';

import { Button } from '../../src/components/Button/Button.tsx';
import styles from './TokenList.module.css';
import { Swatch, TokenList } from './TokenList.tsx';
import { coreTokens } from './tokens.ts';

const meta = {
  title: 'Foundations/Shape and Motion',
  tags: ['autodocs'],
  parameters: {
    controls: { disable: true },
    docs: { description: { component: 'Borders, corners, shadows and animation speeds.' } },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const named = (prefix: string) => coreTokens.filter((name) => name.startsWith(prefix));

const Speeds = () => {
  const [moved, setMoved] = useState(false);

  return (
    <div style={{ display: 'grid', justifyItems: 'start', gap: 'var(--ds-space-4)' }}>
      <Button onClick={() => setMoved(!moved)}>Move the squares</Button>
      <div style={{ width: '100%' }}>
        <TokenList
          names={named('--ds-transition')}
          sample={(value) => (
            <div aria-hidden="true" className={styles.track}>
              <div
                className={classnames(styles.mover, moved && styles.moved)}
                style={{ transition: `inset-inline-start ${value}` }}
              />
            </div>
          )}
        />
      </div>
    </div>
  );
};

export const BorderWidths: Story = {
  parameters: {
    docs: {
      description: {
        story: 'The thin one is for most edges, the thick one is for focus and selection.',
      },
    },
  },
  render: () => (
    <TokenList
      layout="grid"
      names={named('--ds-border-width')}
      sample={(value) => <Swatch style={{ borderWidth: value }} />}
    />
  ),
};

export const Corners: Story = {
  parameters: { docs: { description: { story: 'Full makes pills and circles.' } } },
  render: () => (
    <TokenList
      layout="grid"
      names={named('--ds-radius')}
      sample={(value) => <Swatch style={{ borderRadius: value }} />}
    />
  ),
};

export const Shadows: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'For things that float above the page. They are hard to see in dark themes, so floating things need a border too.',
      },
    },
  },
  render: () => (
    <TokenList
      layout="grid"
      names={named('--ds-shadow')}
      sample={(value) => <Swatch style={{ borderColor: 'var(--ds-border-1)', boxShadow: value }} />}
    />
  ),
};

export const Motion: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'With reduced motion turned on, both speeds are 0 and the squares jump instead of sliding.',
      },
    },
  },
  render: () => <Speeds />,
};
