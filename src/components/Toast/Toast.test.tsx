import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { useToast } from '../../hooks/useToast.ts';
import { ToastProvider } from './Toast.tsx';
import type { ToastOptions, ToastProviderProps } from './Toast.types.ts';

const Trigger = ({ toast, label = 'Save' }: { toast: ToastOptions; label?: string }) => {
  const { show } = useToast();

  return (
    <button type="button" onClick={() => show(toast)}>
      {label}
    </button>
  );
};

const renderWithProvider = (toast: ToastOptions, providerProps: Partial<ToastProviderProps> = {}) =>
  render(
    <ToastProvider {...providerProps}>
      <Trigger toast={toast} />
      <button type="button">Elsewhere</button>
    </ToastProvider>
  );

describe('Toast', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders an empty polite live region', () => {
    renderWithProvider({ message: 'Saved' });
    const region = screen.getByRole('region', { name: 'Notifications' });
    expect(region).toHaveAttribute('aria-live', 'polite');
    expect(region).toBeEmptyDOMElement();
  });

  it('shows a toast with its title and message', async () => {
    renderWithProvider({ title: 'Done', message: 'Your changes are saved.' });
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    const region = screen.getByRole('region', { name: 'Notifications' });
    expect(region).toHaveTextContent('Done');
    expect(region).toHaveTextContent('Your changes are saved.');
  });

  it('uses role="alert" only for danger toasts', async () => {
    renderWithProvider({ message: 'Could not save', intent: 'danger' });
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Could not save');
  });

  it('does not use role="alert" for other intents', async () => {
    renderWithProvider({ message: 'Saved', intent: 'success' });
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('closes with its close button', async () => {
    renderWithProvider({ message: 'Saved' });
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    await userEvent.click(screen.getByRole('button', { name: 'Close notification' }));
    expect(screen.getByRole('region', { name: 'Notifications' })).toBeEmptyDOMElement();
  });

  it('closes itself after the duration', () => {
    vi.useFakeTimers();
    renderWithProvider({ message: 'Saved' }, { duration: 1000 });
    act(() => {
      screen.getByRole('button', { name: 'Save' }).click();
    });
    expect(screen.getByText('Saved')).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(999);
    });
    expect(screen.getByText('Saved')).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.queryByText('Saved')).toBeNull();
  });

  it('stays until dismissed when duration is null', () => {
    vi.useFakeTimers();
    renderWithProvider({ message: 'Saved', duration: null }, { duration: 1000 });
    act(() => {
      screen.getByRole('button', { name: 'Save' }).click();
    });
    act(() => {
      vi.advanceTimersByTime(60_000);
    });
    expect(screen.getByText('Saved')).toBeInTheDocument();
  });

  it('pauses its timer while focused', () => {
    vi.useFakeTimers();
    renderWithProvider({ message: 'Saved' }, { duration: 1000 });
    act(() => {
      screen.getByRole('button', { name: 'Save' }).click();
    });
    act(() => {
      screen.getByRole('button', { name: 'Close notification' }).focus();
    });
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.getByText('Saved')).toBeInTheDocument();
    act(() => {
      screen.getByRole('button', { name: 'Elsewhere' }).focus();
    });
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByText('Saved')).toBeNull();
  });

  it('keeps only the newest toasts up to max', async () => {
    let count = 0;
    const Counter = () => {
      const { show } = useToast();

      return (
        <button
          type="button"
          onClick={() => {
            count += 1;
            show({ message: `Toast ${count}` });
          }}
        >
          Add
        </button>
      );
    };
    render(
      <ToastProvider max={2}>
        <Counter />
      </ToastProvider>
    );
    const add = screen.getByRole('button', { name: 'Add' });
    await userEvent.click(add);
    await userEvent.click(add);
    await userEvent.click(add);
    const region = screen.getByRole('region', { name: 'Notifications' });
    expect(region).not.toHaveTextContent('Toast 1');
    expect(region).toHaveTextContent('Toast 2');
    expect(region).toHaveTextContent('Toast 3');
  });

  it('replaces a toast shown again with the same id', async () => {
    render(
      <ToastProvider>
        <Trigger toast={{ id: 'upload', message: 'Uploading…' }} label="Start" />
        <Trigger toast={{ id: 'upload', message: 'Uploaded' }} label="Finish" />
      </ToastProvider>
    );
    await userEvent.click(screen.getByRole('button', { name: 'Start' }));
    await userEvent.click(screen.getByRole('button', { name: 'Finish' }));
    expect(screen.queryByText('Uploading…')).toBeNull();
    expect(screen.getAllByRole('button', { name: 'Close notification' })).toHaveLength(1);
    expect(screen.getByText('Uploaded')).toBeInTheDocument();
  });

  it('dismisses by id and all at once', async () => {
    const Controls = () => {
      const { show, dismiss, dismissAll } = useToast();

      return (
        <>
          <button type="button" onClick={() => show({ id: 'a', message: 'First' })}>
            Show A
          </button>
          <button type="button" onClick={() => show({ id: 'b', message: 'Second' })}>
            Show B
          </button>
          <button type="button" onClick={() => dismiss('a')}>
            Dismiss A
          </button>
          <button type="button" onClick={dismissAll}>
            Clear
          </button>
        </>
      );
    };
    render(
      <ToastProvider>
        <Controls />
      </ToastProvider>
    );
    await userEvent.click(screen.getByRole('button', { name: 'Show A' }));
    await userEvent.click(screen.getByRole('button', { name: 'Show B' }));
    await userEvent.click(screen.getByRole('button', { name: 'Dismiss A' }));
    expect(screen.queryByText('First')).toBeNull();
    expect(screen.getByText('Second')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(screen.queryByText('Second')).toBeNull();
  });

  it('reaches the close button with Tab and Shift+Tab', async () => {
    renderWithProvider({ message: 'Saved', duration: null });
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Elsewhere' })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Close notification' })).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(screen.getByRole('button', { name: 'Elsewhere' })).toHaveFocus();
  });

  it('uses a custom region label', () => {
    renderWithProvider({ message: 'Saved' }, { label: 'Alerts' });
    expect(screen.getByRole('region', { name: 'Alerts' })).toBeInTheDocument();
  });

  it('throws a clear error without a provider', () => {
    vi.spyOn(console, 'error').mockImplementation(vi.fn());
    expect(() => render(<Trigger toast={{ message: 'x' }} />)).toThrow(
      'useToast must be used inside a ToastProvider'
    );
  });
});
