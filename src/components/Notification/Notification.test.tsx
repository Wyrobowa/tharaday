import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Notification } from './Notification.tsx';

describe('Notification', () => {
  it.each(['danger', 'warning'] as const)('interrupts screen readers for %s', (intent) => {
    render(<Notification intent={intent}>Message</Notification>);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it.each(['neutral', 'info', 'success'] as const)('waits its turn for %s', (intent) => {
    render(<Notification intent={intent}>Message</Notification>);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('renders children as the message', () => {
    render(<Notification>File saved successfully</Notification>);
    expect(screen.getByText('File saved successfully')).toBeInTheDocument();
  });

  it('renders a title when provided', () => {
    render(<Notification title="Success">Done</Notification>);
    expect(screen.getByText('Success')).toBeInTheDocument();
  });

  it('does not render a close button without onClose', () => {
    render(<Notification>Message</Notification>);
    expect(screen.queryByRole('button', { name: 'Close notification' })).not.toBeInTheDocument();
  });

  it('renders a close button when onClose is provided', () => {
    render(<Notification onClose={vi.fn()}>Message</Notification>);
    expect(screen.getByRole('button', { name: 'Close notification' })).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', async () => {
    const onClose = vi.fn();
    render(<Notification onClose={onClose}>Message</Notification>);
    await userEvent.click(screen.getByRole('button', { name: 'Close notification' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
