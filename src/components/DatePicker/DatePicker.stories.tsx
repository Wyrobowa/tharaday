import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { DatePicker } from './DatePicker.tsx';

const meta = {
  title: 'Components/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Picks one date from a calendar. In the calendar, arrow keys move by day and week, Page Up and Page Down by month, and with Shift by year.',
      },
    },
  },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

const Controlled = (args: React.ComponentProps<typeof DatePicker>) => {
  const [value, setValue] = useState<Date | null>(null);

  return <DatePicker {...args} value={value} onChange={setValue} />;
};

const Preselected = (args: React.ComponentProps<typeof DatePicker>) => {
  const [value, setValue] = useState<Date | null>(new Date(2026, 0, 15));

  return <DatePicker {...args} value={value} onChange={setValue} />;
};

const WithMinMaxDemo = (args: React.ComponentProps<typeof DatePicker>) => {
  const [value, setValue] = useState<Date | null>(null);

  return <DatePicker {...args} value={value} onChange={setValue} />;
};

export const Default: Story = {
  render: (args) => <Controlled {...args} />,
  args: { label: 'Date', placeholder: 'Select date' },
};

export const WithPreselectedDate: Story = {
  render: (args) => <Preselected {...args} />,
  args: { label: 'Date' },
};

export const Disabled: Story = {
  args: { label: 'Date', disabled: true },
};

export const WithMinMax: Story = {
  render: (args) => <WithMinMaxDemo {...args} />,
  args: {
    label: 'Date',
    min: new Date(2026, 3, 1),
    max: new Date(2026, 3, 30),
    placeholder: 'April 2026 only',
  },
};
