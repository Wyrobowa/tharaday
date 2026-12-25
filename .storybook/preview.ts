// Design system styles (foundation -> theme refs -> semantics)
import '../src/styles/ds.css';
import './preview.css';

import type { Preview } from '@storybook/react-vite';

const preview: Preview = {
  parameters: {
    a11y: {
      // Fails the Storybook tests, which run every story in every theme.
      test: 'error',
    },
    options: {
      storySort: {
        order: [
          'Introduction',
          'Accessibility',
          'Foundations',
          'Patterns',
          'Components',
          'Layouts',
        ],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },

  initialGlobals: {
    // Set per theme by the Storybook test projects in vitest.config.ts.
    theme: import.meta.env.VITE_STORYBOOK_THEME ?? 'light',
  },

  globalTypes: {
    theme: {
      name: 'Theme',
      toolbar: {
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
          { value: 'retro-light', title: 'Retro Light' },
          { value: 'retro-dark', title: 'Retro Dark' },
          { value: 'sanzo-152-light', title: 'Sanzo-152 Light' },
          { value: 'sanzo-152-dark', title: 'Sanzo-152 Dark' },
        ],
      },
    },
  },

  decorators: [
    (Story, context) => {
      const theme = context.globals.theme as
        'light' | 'dark' | 'retro-light' | 'retro-dark' | 'sanzo-152-light' | 'sanzo-152-dark';
      const root = document.documentElement;

      if (theme === 'light') {
        delete root.dataset.theme;
      } else {
        root.dataset.theme = theme;
      }

      // The page around a story belongs to the theme too.
      document.body.style.backgroundColor = 'var(--ds-surface-0)';
      document.body.style.color = 'var(--ds-text-1)';

      return Story();
    },
  ],
};

export default preview;
