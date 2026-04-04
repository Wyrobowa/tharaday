import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRef } from 'react';

import { useClickOutside } from './useClickOutside.ts';

interface Props {
  onClose: () => void;
  enabled: boolean;
}

const TestComponent = ({ onClose, enabled }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, onClose, enabled);

  return (
    <div data-testid="container">
      <div ref={ref} data-testid="inside">
        Inside
      </div>
      <div data-testid="outside">Outside</div>
    </div>
  );
};

describe('useClickOutside', () => {
  it('calls onClose when clicking outside the ref element', async () => {
    const onClose = vi.fn();
    render(<TestComponent onClose={onClose} enabled />);
    await userEvent.click(screen.getByTestId('outside'));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('does not call onClose when clicking inside the ref element', async () => {
    const onClose = vi.fn();
    render(<TestComponent onClose={onClose} enabled />);
    await userEvent.click(screen.getByTestId('inside'));
    expect(onClose).not.toHaveBeenCalled();
  });

  it('calls onClose when Escape is pressed', async () => {
    const onClose = vi.fn();
    render(<TestComponent onClose={onClose} enabled />);
    await userEvent.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('does not call onClose on outside click when disabled', async () => {
    const onClose = vi.fn();
    render(<TestComponent onClose={onClose} enabled={false} />);
    await userEvent.click(screen.getByTestId('outside'));
    expect(onClose).not.toHaveBeenCalled();
  });

  it('does not call onClose on Escape when disabled', async () => {
    const onClose = vi.fn();
    render(<TestComponent onClose={onClose} enabled={false} />);
    await userEvent.keyboard('{Escape}');
    expect(onClose).not.toHaveBeenCalled();
  });

  it('stops calling onClose after enabled becomes false', async () => {
    const onClose = vi.fn();
    const { rerender } = render(<TestComponent onClose={onClose} enabled />);
    rerender(<TestComponent onClose={onClose} enabled={false} />);
    await userEvent.click(screen.getByTestId('outside'));
    expect(onClose).not.toHaveBeenCalled();
  });
});
