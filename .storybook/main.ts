import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: [
    './Introduction.mdx',
    './Accessibility.mdx',
    './LoadingPatterns.mdx',
    './foundations/*.stories.tsx',
    '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
  framework: '@storybook/react-vite',
  staticDirs: ['./public'],
  // Used by the docs container. Found late, they make the tests reload halfway on an empty cache.
  viteFinal: (config) => ({
    ...config,
    optimizeDeps: {
      ...config.optimizeDeps,
      include: [
        ...(config.optimizeDeps?.include ?? []),
        '@storybook/addon-docs/blocks',
        'storybook/internal/core-events',
        'storybook/preview-api',
        'storybook/theming',
      ],
    },
  }),
};
export default config;
