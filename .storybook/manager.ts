import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Tharaday',
    brandUrl: 'https://github.com/Wyrobowa/tharaday',
    brandImage: './tharaday-logo.svg',
    brandTarget: '_blank',
    colorPrimary: '#637ab3',
    colorSecondary: '#637ab3',
  }),
});
