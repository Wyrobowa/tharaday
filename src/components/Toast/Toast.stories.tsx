import type { Meta, StoryObj } from '@storybook/react-vite';

import { useToast } from '../../hooks/useToast.ts';
import { Box } from '../Box/Box.tsx';
import { Button } from '../Button/Button.tsx';
import { ToastProvider } from './Toast.tsx';

const meta = {
  title: 'Components/Toast',
  component: ToastProvider,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Short-lived messages that appear in a corner of the screen. A toast is a [Notification](?path=/docs/components-notification--docs) — same intents and look — shown through \`useToast()\`.

Wrap the app in \`ToastProvider\` once, then call \`show()\` anywhere below it:

\`\`\`tsx
const { show } = useToast();
show({ intent: 'success', title: 'Saved', message: 'Your changes are saved.' });
\`\`\`

**Accessibility**
- Toasts are announced politely; \`danger\` toasts interrupt (\`role="alert"\`).
- The timer pauses while the pointer is over a toast or focus is inside it.
- Don't put the only way to do something in a toast — it goes away.
        `,
      },
    },
  },
  argTypes: {
    placement: {
      control: 'select',
      options: ['top-left', 'top', 'top-right', 'bottom-left', 'bottom', 'bottom-right'],
    },
  },
  args: {
    children: null,
    placement: 'bottom-right',
    duration: 5000,
    max: 3,
  },
  render: (args) => (
    <ToastProvider {...args}>
      <Demo />
    </ToastProvider>
  ),
} satisfies Meta<typeof ToastProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

const Demo = () => {
  const { show, dismissAll } = useToast();

  return (
    <Box display="flex" gap={2} flexWrap="wrap" justifyContent="center">
      <Button
        onClick={() =>
          show({ intent: 'success', title: 'Saved', message: 'Your changes are saved.' })
        }
      >
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() => show({ intent: 'info', message: 'A new version is available.' })}
      >
        Info
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          show({
            intent: 'danger',
            title: 'Could not save',
            message: 'Check your connection and try again.',
            duration: null,
          })
        }
      >
        Danger (stays)
      </Button>
      <Button variant="subtle" onClick={dismissAll}>
        Clear all
      </Button>
    </Box>
  );
};

export const Default: Story = {};

export const TopCenter: Story = {
  name: 'Top center',
  args: { placement: 'top' },
};

const ReplaceDemo = () => {
  const { show } = useToast();

  const upload = () => {
    show({ id: 'upload', message: 'Uploading photo…', duration: null });
    setTimeout(() => {
      show({ id: 'upload', intent: 'success', message: 'Photo uploaded.' });
    }, 1500);
  };

  return <Button onClick={upload}>Upload</Button>;
};

export const Replace: Story = {
  name: 'Update a toast',
  parameters: {
    docs: {
      description: { story: 'Show again with the same `id` to replace a toast in place.' },
    },
  },
  render: (args) => (
    <ToastProvider {...args}>
      <ReplaceDemo />
    </ToastProvider>
  ),
};
