import type { Meta, StoryObj } from '@storybook/react-vite';

import { CheckIcon, ClockIcon, UploadIcon } from '../../icons/icons.tsx';
import { Timeline } from './Timeline.tsx';

const meta = {
  title: 'Components/Timeline',
  component: Timeline,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
A history of events as an ordered list: an order's progress, an activity feed, release notes. Each event has an optional time (a \`<time>\` element), a title and a description.

For progress through the steps of a task (step 2 of 4), use [Stepper](?path=/docs/components-stepper--docs).

The marker colour (\`intent\`) is decoration — say what happened in the title too.
        `,
      },
    },
  },
  args: {
    'aria-label': 'Order history',
    items: [
      { id: 'placed', title: 'Order placed', time: '9 March, 10:24', dateTime: '2026-03-09T10:24' },
      {
        id: 'paid',
        title: 'Payment received',
        time: '9 March, 10:25',
        dateTime: '2026-03-09T10:25',
      },
      {
        id: 'shipped',
        title: 'Shipped',
        description: 'Left the warehouse in Gdańsk. Tracking number TH-482-019.',
        time: '10 March',
        dateTime: '2026-03-10',
        intent: 'info',
      },
      {
        id: 'delivered',
        title: 'Delivered',
        time: '12 March',
        dateTime: '2026-03-12',
        intent: 'success',
      },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ width: '22rem', maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Timeline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithIcons: Story = {
  name: 'With icons',
  args: {
    'aria-label': 'Deploy log',
    items: [
      { id: 'queued', title: 'Build queued', time: '14:02', icon: <ClockIcon size={12} /> },
      {
        id: 'uploaded',
        title: 'Assets uploaded',
        time: '14:05',
        icon: <UploadIcon size={12} />,
        intent: 'info',
      },
      {
        id: 'live',
        title: 'Deployed to production',
        time: '14:06',
        icon: <CheckIcon size={12} />,
        intent: 'success',
      },
    ],
  },
};

export const Intents: Story = {
  args: {
    'aria-label': 'Intents',
    items: [
      { id: 'n', title: 'Neutral' },
      { id: 'i', title: 'Info', intent: 'info' },
      { id: 's', title: 'Success', intent: 'success' },
      { id: 'w', title: 'Warning', intent: 'warning' },
      { id: 'd', title: 'Danger', intent: 'danger' },
    ],
  },
};
