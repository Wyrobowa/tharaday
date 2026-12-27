// Design system styles (foundation -> theme refs -> semantics)
import '../src/styles/ds.css';
import './preview.css';

import type { Preview } from '@storybook/react-vite';

import { applyTheme } from './theme.ts';
import { ThemedDocsContainer } from './ThemedDocsContainer.tsx';

const preview: Preview = {
  parameters: {
    a11y: {
      // Fails the Storybook tests, which run every story in every theme.
      test: 'error',
    },
    docs: { container: ThemedDocsContainer },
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
      applyTheme(context.globals.theme);

      // The page around a story belongs to the theme too.
      document.body.style.backgroundColor = 'var(--ds-surface-0)';
      document.body.style.color = 'var(--ds-text-1)';

      return Story();
    },
  ],
};

export default preview;
