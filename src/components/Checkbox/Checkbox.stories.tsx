import type { Meta, StoryObj } from '@storybook/react-vite';

import { Box } from '../Box/Box.tsx';
import { Checkbox } from './Checkbox.tsx';

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Turns an option on or off, or picks several from a list. For a setting that applies right away, use [Switch](?path=/docs/components-switch--docs).',
      },
    },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'I agree to the terms and conditions',
  },
};

export const Checked: Story = {
  args: {
    label: 'Remember me',
    defaultChecked: true,
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Notifications',
    helperText: 'Receive email notifications about your account activity.',
  },
};

export const Error: Story = {
  args: {
    label: 'Required agreement',
    error: true,
    helperText: 'You must agree to continue.',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled option',
    disabled: true,
  },
};

export const All: Story = {
  name: 'Gallery',
  render: () => (
    <Box display="flex" flexDirection="column" gap={6}>
      <Checkbox label="Default" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="With Helper Text" helperText="Additional information here" />
      <Checkbox label="Error State" error helperText="This field is required" />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Disabled Checked" disabled defaultChecked />
    </Box>
  ),
};
