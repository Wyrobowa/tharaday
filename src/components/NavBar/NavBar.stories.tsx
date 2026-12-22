import type { Meta, StoryObj } from '@storybook/react';

import { CalendarIcon, FileIcon, SearchIcon, UploadIcon } from '../../icons/icons.tsx';
import { Button } from '../Button/Button.tsx';
import { NavBar } from './NavBar.tsx';

const meta: Meta<typeof NavBar> = {
  title: 'Components/NavBar',
  component: NavBar,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NavBar>;

const defaultItems = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact', disabled: true },
];

export const Default: Story = {
  args: {
    items: defaultItems,
    activeId: 'home',
    logo: (
      <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--ds-info-1)' }}>Logo</div>
    ),
  },
};

export const WithActions: Story = {
  args: {
    ...Default.args,
    actions: (
      <>
        <Button size="sm" variant="outline">
          Log in
        </Button>
        <Button size="sm">Get Started</Button>
      </>
    ),
  },
};

export const Simple: Story = {
  args: {
    items: defaultItems,
    activeId: 'services',
  },
};

const sidebarItems = [
  { id: 'files', label: 'Files', icon: <FileIcon size={16} /> },
  { id: 'uploads', label: 'Uploads', icon: <UploadIcon size={16} /> },
  { id: 'calendar', label: 'Calendar', icon: <CalendarIcon size={16} /> },
  { id: 'search', label: 'Search', icon: <SearchIcon size={16} />, disabled: true },
];

export const Vertical: Story = {
  name: 'Vertical (sidebar)',
  args: {
    orientation: 'vertical',
    'aria-label': 'Sidebar',
    items: sidebarItems,
    activeId: 'uploads',
    logo: <strong>Tharaday</strong>,
    actions: (
      <Button variant="outline" size="sm">
        Settings
      </Button>
    ),
  },
  decorators: [
    (Story) => (
      <div style={{ display: 'flex', height: '28rem', width: '15rem' }}>
        <Story />
      </div>
    ),
  ],
};

export const Links: Story = {
  args: {
    items: [
      { id: 'home', label: 'Home', href: '#home' },
      { id: 'docs', label: 'Docs', href: '#docs' },
      { id: 'blog', label: 'Blog', href: '#blog' },
    ],
    activeId: 'docs',
  },
  parameters: {
    docs: {
      description: {
        story: 'Items with `href` render as links; `activeId` sets `aria-current="page"`.',
      },
    },
  },
};
