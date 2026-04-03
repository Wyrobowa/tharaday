import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Drawer } from './Drawer.tsx';

describe('Drawer', () => {
  it('renders nothing when closed', () => {
    render(<Drawer isOpen={false} onClose={() => {}} title="Test" />);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('renders when open', () => {
    render(<Drawer isOpen onClose={() => {}} title="Test drawer" />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Test drawer')).toBeInTheDocument();
  });

  it('renders children', () => {
    render(
      <Drawer isOpen onClose={() => {}}>
        <p>Drawer content</p>
      </Drawer>
    );
    expect(screen.getByText('Drawer content')).toBeInTheDocument();
  });

  it('renders footer when provided', () => {
    render(
      <Drawer isOpen onClose={() => {}} footer={<button>Confirm</button>}>
        Content
      </Drawer>
    );
    expect(screen.getByRole('button', { name: 'Confirm' })).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', async () => {
    const onClose = vi.fn();
    render(<Drawer isOpen onClose={onClose} title="Test" />);
    await userEvent.click(screen.getByRole('button', { name: 'Close drawer' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('calls onClose when Escape is pressed', async () => {
    const onClose = vi.fn();
    render(<Drawer isOpen onClose={onClose} title="Test" />);
    await userEvent.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledOnce();
  });
});
