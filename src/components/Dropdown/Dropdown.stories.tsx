import type { Meta, StoryObj } from '@storybook/react';

import { Dropdown } from './Dropdown.tsx';

const meta: Meta<typeof Dropdown> = {
  title: 'Components/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
A custom select built on a \`button\` + \`listbox\` pattern. Supports both controlled (\`value\` + \`onChange\`) and uncontrolled (\`defaultValue\`) usage. Options can carry an optional description and can be individually disabled. Set \`searchable\` to type and filter the options (an autocomplete / combobox), and \`multiple\` to pick several; they combine.

**When to use**
Use Dropdown when you need richer option rendering (descriptions, icons) or tighter visual control over the trigger. For simple native selects, use the \`Select\` component instead.

**Keyboard interaction**

| Key | Behaviour |
|-----|-----------|
| \`Enter\` / \`Space\` | Toggle open; select focused option when open |
| \`ArrowDown\` | Open list or move focus to next option |
| \`ArrowUp\` | Open list or move focus to previous option |
| \`Home\` | Move focus to first option |
| \`End\` | Move focus to last option |
| \`Escape\` | Close list and return focus to trigger |
| \`Tab\` | Close list and move focus to next element |
        `,
      },
    },
  },
  argTypes: {
    onChange: { action: 'changed' },
  },
};

export default meta;
type Story = StoryObj<typeof Dropdown>;

const options = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry', description: 'Sweet red fruit' },
  { value: 'dragonfruit', label: 'Dragonfruit', disabled: true },
  { value: 'elderberry', label: 'Elderberry' },
];

export const Default: Story = {
  args: {
    options,
    placeholder: 'Select a fruit',
  },
};

export const WithLabel: Story = {
  args: {
    options,
    label: 'Fruits',
    helperText: 'Choose your favorite fruit',
  },
};

export const WithValue: Story = {
  args: {
    options,
    label: 'Prefilled',
    defaultValue: 'cherry',
  },
};

export const Error: Story = {
  args: {
    options,
    label: 'Fruit selection',
    error: true,
    helperText: 'This field is required',
  },
};

export const Disabled: Story = {
  args: {
    options,
    label: 'Disabled dropdown',
    disabled: true,
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Dropdown options={options} size="sm" placeholder="Small" />
      <Dropdown options={options} size="md" placeholder="Medium" />
      <Dropdown options={options} size="lg" placeholder="Large" />
    </div>
  ),
};

export const FullWidth: Story = {
  args: {
    options,
    label: 'Full Width',
    fullWidth: true,
  },
  render: (args) => (
    <div style={{ width: '400px', maxWidth: '100%' }}>
      <Dropdown {...args} />
    </div>
  ),
};

const countries = [
  'Australia',
  'Austria',
  'Belgium',
  'Brazil',
  'Canada',
  'Denmark',
  'Finland',
  'France',
  'Germany',
  'Ireland',
  'Italy',
  'Japan',
  'Netherlands',
  'Norway',
  'Poland',
  'Portugal',
  'Spain',
  'Sweden',
  'Switzerland',
  'United Kingdom',
  'United States',
].map((name) => ({ value: name.toLowerCase().replace(/ /g, '-'), label: name }));

export const Searchable: Story = {
  args: {
    label: 'Country',
    placeholder: 'Type to search',
    options: countries,
    searchable: true,
    helperText: 'An autocomplete: type to filter, arrows to move, Enter to pick.',
  },
};

export const Multiple: Story = {
  args: {
    label: 'Fruit',
    placeholder: 'Pick any',
    options,
    multiple: true,
    defaultValue: ['apple'],
    helperText: 'The list stays open while you pick.',
  },
};

export const SearchableMultiple: Story = {
  name: 'Searchable + multiple',
  args: {
    label: 'Countries',
    placeholder: 'Type to search',
    options: countries,
    multiple: true,
    searchable: true,
    defaultValue: ['poland', 'spain'],
  },
};
