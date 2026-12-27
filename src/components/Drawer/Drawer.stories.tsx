import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Button } from '../Button/Button.tsx';
import { Drawer } from './Drawer.tsx';

const meta = {
  title: 'Components/Drawer',
  component: Drawer,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A panel that slides in from an edge of the screen, for details or a longer form. It keeps keyboard focus inside until it closes. For a short question, use [Modal](?path=/docs/components-modal--docs).',
      },
    },
  },
  argTypes: {
    placement: { control: 'select', options: ['left', 'right', 'top', 'bottom'] },
    size: { control: 'select', options: ['sm', 'md', 'lg', 'xl', 'full'] },
  },
  args: {
    isOpen: false,
    onClose: () => {},
  },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

const DrawerDemo = (args: React.ComponentProps<typeof Drawer>) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open drawer</Button>
      <Drawer {...args} isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};

export const Right: Story = {
  render: (args) => <DrawerDemo {...args} />,
  args: {
    title: 'Drawer title',
    placement: 'right',
    children: <p style={{ margin: 0 }}>Drawer content goes here.</p>,
  },
};

export const Left: Story = {
  render: (args) => <DrawerDemo {...args} />,
  args: {
    title: 'Left drawer',
    placement: 'left',
    children: <p style={{ margin: 0 }}>Drawer content goes here.</p>,
  },
};

export const WithFooter: Story = {
  render: (args) => <DrawerDemo {...args} />,
  args: {
    title: 'Confirm action',
    children: <p style={{ margin: 0 }}>Are you sure you want to proceed?</p>,
    footer: (
      <>
        <Button variant="subtle">Cancel</Button>
        <Button intent="danger">Delete</Button>
      </>
    ),
  },
};

export const Small: Story = {
  render: (args) => <DrawerDemo {...args} />,
  args: { title: 'Small drawer', size: 'sm', children: <p style={{ margin: 0 }}>Content.</p> },
};
