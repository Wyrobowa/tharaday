import type { Meta, StoryObj } from '@storybook/react-vite';

import { Box } from '../Box/Box.tsx';
import type { StepOptions } from './Step.types.ts';
import { Stepper } from './Stepper.tsx';

const meta = {
  title: 'Components/Stepper',
  component: Stepper,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Shows the steps of a task and which one the person is on. For things that already happened, use [Timeline](?path=/docs/components-timeline--docs).',
      },
    },
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

const steps: StepOptions[] = [
  {
    id: 'account',
    label: 'Account',
    description: 'Create login details',
  },
  {
    id: 'profile',
    label: 'Profile',
    description: 'Add personal information',
  },
  {
    id: 'billing',
    label: 'Billing',
    description: 'Choose a plan',
  },
  {
    id: 'review',
    label: 'Review',
    description: 'Confirm and submit',
  },
];

export const Default: Story = {
  args: {
    steps,
    currentStep: 1,
  },
};

export const Vertical: Story = {
  args: {
    steps,
    currentStep: 2,
    orientation: 'vertical',
  },
  render: (args) => (
    <Box width="360px" maxWidth="100%">
      <Stepper {...args} />
    </Box>
  ),
};

export const WithStatuses: Story = {
  args: {
    steps: [
      { id: 'done', label: 'Done', description: 'Completed step', status: 'completed' },
      { id: 'current', label: 'Current', description: 'In progress', status: 'current' },
      { id: 'error', label: 'Error', description: 'Needs attention', status: 'error' },
      { id: 'upcoming', label: 'Upcoming', description: 'Not started', status: 'upcoming' },
    ],
  },
};

export const Clickable: Story = {
  args: {
    steps,
    currentStep: 0,
  },
  render: (args) => (
    <Box width="520px" maxWidth="100%">
      <Stepper
        {...args}
        onStepClick={(step) => {
          console.log('Clicked step:', step.id);
        }}
      />
    </Box>
  ),
};
