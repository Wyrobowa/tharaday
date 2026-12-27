import type { Meta, StoryObj } from '@storybook/react-vite';

import { Box } from '../Box/Box.tsx';
import { Input } from './Input.tsx';

const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A field for one line of text. The `password`, `search` and `number` types add their own buttons: show, clear, and plus and minus.',
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    error: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    fullWidth: {
      control: 'boolean',
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'search', 'number', 'time', 'date'],
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    helperText: 'We will never share your email.',
  },
};

export const WithError: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter password',
    error: true,
    helperText: 'Password is too short.',
    defaultValue: '123',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter username',
    disabled: true,
    defaultValue: 'janedoe',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    label: 'Small Input',
    placeholder: 'Small input',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    label: 'Large Input',
    placeholder: 'Large input',
  },
};

export const All: Story = {
  name: 'Gallery',
  render: () => (
    <Box display="flex" flexDirection="column" gap={8} width="400px" maxWidth="100%">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Box key={size} display="flex" flexDirection="column" gap={4}>
          <Box as="h3" margin={0} style={{ textTransform: 'capitalize' }}>
            Size: {size}
          </Box>
          <Input size={size} label="Default" placeholder="Default placeholder" />
          <Input
            size={size}
            label="With Error"
            placeholder="Error placeholder"
            error
            helperText="This field is required"
          />
          <Input
            size={size}
            label="Disabled"
            placeholder="Disabled placeholder"
            disabled
            defaultValue="Some value"
          />
        </Box>
      ))}
    </Box>
  ),
};

export const Password: Story = {
  args: {
    type: 'password',
    label: 'Password',
    defaultValue: 'correct horse battery staple',
    helperText: 'Use the eye button to show or hide it.',
  },
};

export const Search: Story = {
  args: {
    type: 'search',
    label: 'Search',
    placeholder: 'Search components',
    defaultValue: 'Button',
  },
};

export const NumberField: Story = {
  name: 'Number',
  args: {
    type: 'number',
    label: 'Guests',
    defaultValue: '2',
    min: 1,
    max: 10,
    helperText: 'Between 1 and 10.',
  },
};

export const Time: Story = {
  args: {
    type: 'time',
    label: 'Start time',
    defaultValue: '09:30',
    helperText: 'Uses the browser’s own time picker.',
  },
};

export const Types: Story = {
  render: () => (
    <Box display="flex" flexDirection="column" gap={4}>
      <Input type="password" label="Password (sm)" size="sm" defaultValue="secret" />
      <Input type="search" label="Search (md)" defaultValue="cats" />
      <Input type="number" label="Number (lg)" size="lg" defaultValue="3" />
      <Input type="search" label="Search (disabled)" defaultValue="cats" disabled />
    </Box>
  ),
};
