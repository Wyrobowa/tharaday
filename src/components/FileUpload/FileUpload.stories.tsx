import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { FileUpload } from './FileUpload.tsx';

const meta = {
  title: 'Components/FileUpload',
  component: FileUpload,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Choose files with a button or by dropping them. Chosen files are listed with their size and a remove button; files that don't fit \`accept\`, \`maxSize\` or \`maxFiles\` are listed with the reason (and passed to \`onReject\`).

The native \`<input type="file">\` keeps the chosen files, so with \`name\` it submits with a form.

Checks here are for the user's sake only — always validate uploads on the server too.
        `,
      },
    },
  },
  args: {
    label: 'Attachments',
    onChange: fn(),
    onReject: fn(),
  },
  decorators: [
    (Story) => (
      <div style={{ width: '24rem', maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { helperText: 'Any file.' },
};

export const Multiple: Story = {
  args: {
    multiple: true,
    maxFiles: 3,
    helperText: 'Up to 3 files.',
    defaultFiles: [
      new File(['x'.repeat(240_000)], 'brief.pdf', { type: 'application/pdf' }),
      new File(['x'.repeat(1_800_000)], 'moodboard.png', { type: 'image/png' }),
    ],
  },
};

export const Restricted: Story = {
  name: 'Type and size limits',
  args: {
    label: 'Photo',
    accept: 'image/*',
    maxSize: 2 * 1024 * 1024,
    helperText: 'An image, up to 2 MB.',
  },
};

export const Error: Story = {
  args: { error: true, helperText: 'Add at least one attachment.' },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const FormValue: Story = {
  name: 'Form value',
  args: { multiple: true, name: 'attachments' },
  parameters: {
    docs: {
      description: { story: 'Checks in a real browser that the native input holds the files.' },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvasElement.querySelector<HTMLInputElement>('input[type="file"]');
    if (!input) {
      throw new globalThis.Error('No file input');
    }
    // Choose files the way the browser's picker does (user-event's upload stubs `files`).
    const picked = new DataTransfer();
    picked.items.add(new File(['a'], 'a.pdf', { type: 'application/pdf' }));
    picked.items.add(new File(['b'], 'b.pdf', { type: 'application/pdf' }));
    input.files = picked.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
    await expect(await canvas.findByRole('button', { name: 'Remove a.pdf' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Remove a.pdf' }));
    await expect(Array.from(input.files ?? []).map((file) => file.name)).toEqual(['b.pdf']);
  },
};
