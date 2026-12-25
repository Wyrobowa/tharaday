import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig, defineProject } from 'vitest/config';

const dirname =
  typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

const themes = ['light', 'dark', 'retro-light', 'retro-dark', 'sanzo-152-light', 'sanzo-152-dark'];

export default defineConfig({
  test: {
    projects: [
      // jsdom unit tests
      defineProject({
        test: {
          name: 'unit',
          globals: true,
          environment: 'jsdom',
          setupFiles: ['./src/test/setup.ts'],
          include: ['src/**/*.test.{ts,tsx}'],
          exclude: ['src/**/*.browser.test.{ts,tsx}'],
          typecheck: {
            tsconfig: './tsconfig.test.json',
          },
          css: {
            modules: {
              classNameStrategy: 'non-scoped',
            },
          },
        },
      }),
      // Browser tests for CSS token/theme resolution (require real Chromium)
      defineProject({
        test: {
          name: 'browser',
          globals: true,
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }],
          },
          include: ['src/**/*.browser.test.{ts,tsx}'],
        },
      }),
      // Every story in a real browser, once per theme, with accessibility checks
      ...themes.map((theme) =>
        defineProject({
          plugins: [storybookTest({ configDir: path.join(dirname, '.storybook') })],
          test: {
            name: `storybook-${theme}`,
            env: { VITE_STORYBOOK_THEME: theme },
            browser: {
              enabled: true,
              headless: true,
              provider: playwright(),
              instances: [{ browser: 'chromium' }],
            },
            setupFiles: ['.storybook/vitest.setup.ts'],
          },
        })
      ),
    ],
  },
});
