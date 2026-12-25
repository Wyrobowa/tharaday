import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { useFocusTrap } from './useFocusTrap.ts';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isLoading?: boolean;
}

const TestComponent = ({ isOpen, onClose, isLoading }: Props) => {
  const ref = useFocusTrap<HTMLDivElement>({ isOpen, onClose, isLoading });
  if (!isOpen) {
    return <button data-testid="trigger">Open</button>;
  }

  return (
    <>
      <button data-testid="trigger">Open</button>
      <div ref={ref} data-testid="trap">
        <button data-testid="first">First</button>
        <button data-testid="second">Second</button>
        <button data-testid="last">Last</button>
      </div>
    </>
  );
};

describe('useFocusTrap', () => {
  beforeEach(() => {
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      cb(0);

      return 0;
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('locks body scroll when open', () => {
    render(<TestComponent isOpen onClose={vi.fn()} />);
    expect(document.body.style.overflow).toBe('hidden');
  });

  it('unlocks body scroll when closed', () => {
    const { rerender } = render(<TestComponent isOpen onClose={vi.fn()} />);
    rerender(<TestComponent isOpen={false} onClose={vi.fn()} />);
    expect(document.body.style.overflow).toBe('unset');
  });

  it('moves focus to the first focusable element when opened', () => {
    render(<TestComponent isOpen onClose={vi.fn()} />);
    expect(document.activeElement).toBe(screen.getByTestId('first'));
  });

  it('calls onClose when Escape is pressed', async () => {
    const onClose = vi.fn();
    render(<TestComponent isOpen onClose={onClose} />);
    await userEvent.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('does not call onClose on Escape when isLoading', async () => {
    const onClose = vi.fn();
    render(<TestComponent isOpen isLoading onClose={onClose} />);
    await userEvent.keyboard('{Escape}');
    expect(onClose).not.toHaveBeenCalled();
  });

  it('cycles Tab from last to first focusable element', async () => {
    render(<TestComponent isOpen onClose={vi.fn()} />);
    screen.getByTestId('last').focus();
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(screen.getByTestId('first'));
  });

  it('cycles Shift+Tab from first to last focusable element', async () => {
    render(<TestComponent isOpen onClose={vi.fn()} />);
    screen.getByTestId('first').focus();
    await userEvent.keyboard('{Shift>}{Tab}{/Shift}');
    expect(document.activeElement).toBe(screen.getByTestId('last'));
  });

  it('restores focus to the previously focused element on close', () => {
    const { rerender } = render(<TestComponent isOpen={false} onClose={vi.fn()} />);
    screen.getByTestId('trigger').focus();
    expect(document.activeElement).toBe(screen.getByTestId('trigger'));

    rerender(<TestComponent isOpen onClose={vi.fn()} />);
    rerender(<TestComponent isOpen={false} onClose={vi.fn()} />);

    expect(document.activeElement).toBe(screen.getByTestId('trigger'));
  });

  it('keeps focus where it is when loading starts', () => {
    const { rerender } = render(<TestComponent isOpen onClose={vi.fn()} />);
    screen.getByTestId('second').focus();
    rerender(<TestComponent isOpen isLoading onClose={vi.fn()} />);
    expect(screen.getByTestId('second')).toHaveFocus();
  });
});
