import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Popover } from '../Popover/Popover.tsx';
import { Modal } from './Modal.tsx';

describe('Modal', () => {
  it('renders nothing when closed', () => {
    render(<Modal isOpen={false} onClose={vi.fn()} title="Test" />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders a dialog when open', () => {
    render(<Modal isOpen onClose={vi.fn()} title="Test" />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('renders the title', () => {
    render(<Modal isOpen onClose={vi.fn()} title="My Modal" />);
    expect(screen.getByText('My Modal')).toBeInTheDocument();
  });

  it('sets aria-labelledby pointing to the title', () => {
    render(<Modal isOpen onClose={vi.fn()} title="My Modal" />);
    const dialog = screen.getByRole('dialog');
    const titleId = dialog.getAttribute('aria-labelledby');
    expect(titleId).toBeTruthy();
    expect(document.getElementById(titleId!)).toHaveTextContent('My Modal');
  });

  it('renders children', () => {
    render(
      <Modal isOpen onClose={vi.fn()} title="Test">
        <p>Modal body</p>
      </Modal>
    );
    expect(screen.getByText('Modal body')).toBeInTheDocument();
  });

  it('renders footer when provided', () => {
    render(
      <Modal isOpen onClose={vi.fn()} title="Test" footer={<button>Confirm</button>}>
        Body
      </Modal>
    );
    expect(screen.getByRole('button', { name: 'Confirm' })).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', async () => {
    const onClose = vi.fn();
    render(<Modal isOpen onClose={onClose} title="Test" />);
    await userEvent.click(screen.getByRole('button', { name: 'Close modal' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when overlay is clicked', async () => {
    const onClose = vi.fn();
    const { container } = render(<Modal isOpen onClose={onClose} title="Test" />);
    const overlay = container.ownerDocument.body.querySelector('[class*="overlay"]') as HTMLElement;
    await userEvent.click(overlay);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when Escape key is pressed', async () => {
    const onClose = vi.fn();
    render(<Modal isOpen onClose={onClose} title="Test" />);
    await userEvent.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not call onClose on Escape when isLoading', async () => {
    const onClose = vi.fn();
    render(<Modal isOpen isLoading onClose={onClose} title="Test" />);
    await userEvent.keyboard('{Escape}');
    expect(onClose).not.toHaveBeenCalled();
  });

  it('disables close button when isLoading', () => {
    render(<Modal isOpen isLoading onClose={vi.fn()} title="Test" />);
    expect(screen.getByRole('button', { name: 'Close modal' })).toBeDisabled();
  });

  it('has aria-modal="true"', () => {
    render(<Modal isOpen onClose={vi.fn()} title="Test" />);
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
  });

  it('omits aria-labelledby when no title is provided', () => {
    render(<Modal isOpen onClose={vi.fn()} />);
    expect(screen.getByRole('dialog')).not.toHaveAttribute('aria-labelledby');
  });

  it('can be named without a visible title', () => {
    render(<Modal isOpen onClose={vi.fn()} aria-label="Preview" />);
    expect(screen.getByRole('dialog', { name: 'Preview' })).toBeInTheDocument();
  });

  it('stays open when Escape closes something inside it', async () => {
    const onClose = vi.fn();
    render(
      <Modal isOpen onClose={onClose} title="Edit">
        <Popover trigger={<button type="button">More</button>}>Details</Popover>
      </Modal>
    );
    await userEvent.click(screen.getByRole('button', { name: 'More' }));
    await userEvent.keyboard('{Escape}');
    expect(onClose).not.toHaveBeenCalled();
    await userEvent.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledOnce();
  });
});
