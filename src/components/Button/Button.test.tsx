import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { PlusIcon } from '../../icons/icons.tsx';
import { Button } from './Button.tsx';

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
  });

  it('has type="button" by default', () => {
    render(<Button>Click</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('accepts type="submit" for form submission', () => {
    render(<Button type="submit">Submit</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });

  it('accepts type="reset"', () => {
    render(<Button type="reset">Reset</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'reset');
  });

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('is disabled when disabled prop is set', () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('does not call onClick when disabled', async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Disabled
      </Button>
    );
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  describe('isLoading', () => {
    it('is marked disabled but keeps keyboard focus when loading starts', async () => {
      const { rerender } = render(<Button>Submit</Button>);
      await userEvent.tab();
      rerender(<Button isLoading>Submit</Button>);
      expect(screen.getByRole('button')).toHaveAttribute('aria-disabled', 'true');
      expect(screen.getByRole('button')).toHaveFocus();
    });

    it('does not submit a form when loading', async () => {
      const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
      render(
        <form onSubmit={onSubmit}>
          <Button type="submit" isLoading>
            Submit
          </Button>
        </form>
      );
      await userEvent.click(screen.getByRole('button'));
      expect(onSubmit).not.toHaveBeenCalled();
    });

    it('sets aria-busy when loading', () => {
      render(<Button isLoading>Submit</Button>);
      expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
    });

    it('does not set aria-busy when not loading', () => {
      render(<Button>Submit</Button>);
      expect(screen.getByRole('button')).not.toHaveAttribute('aria-busy');
    });

    it('renders a spinner svg when loading', () => {
      const { container } = render(<Button isLoading>Submit</Button>);
      expect(container.querySelector('svg')).toBeInTheDocument();
    });

    it('does not render a spinner when not loading', () => {
      const { container } = render(<Button>Submit</Button>);
      expect(container.querySelector('svg')).not.toBeInTheDocument();
    });

    it('does not call onClick when loading', async () => {
      const onClick = vi.fn();
      render(
        <Button isLoading onClick={onClick}>
          Submit
        </Button>
      );
      await userEvent.click(screen.getByRole('button'));
      expect(onClick).not.toHaveBeenCalled();
    });
  });

  describe('icon', () => {
    it('renders an icon-only button named by aria-label', () => {
      render(<Button icon={<PlusIcon />} aria-label="Add item" />);
      expect(screen.getByRole('button', { name: 'Add item' })).toBeInTheDocument();
    });

    it('renders a leading icon next to the text', () => {
      render(<Button icon={<PlusIcon />}>Add item</Button>);
      const button = screen.getByRole('button', { name: 'Add item' });
      expect(button.querySelector('svg')).toBeInTheDocument();
    });

    it('hides the icon from assistive tech', () => {
      render(<Button icon={<PlusIcon />}>Add item</Button>);
      expect(screen.queryByRole('img')).toBeNull();
    });

    it('shows only the spinner when an icon-only button is loading', () => {
      render(<Button icon={<PlusIcon />} aria-label="Adding" isLoading />);
      const button = screen.getByRole('button', { name: 'Adding' });
      expect(button).toHaveAttribute('aria-busy', 'true');
      expect(button.querySelectorAll('svg')).toHaveLength(1);
    });

    it('calls onClick when an icon-only button is clicked', async () => {
      const onClick = vi.fn();
      render(<Button icon={<PlusIcon />} aria-label="Add item" onClick={onClick} />);
      await userEvent.click(screen.getByRole('button', { name: 'Add item' }));
      expect(onClick).toHaveBeenCalledOnce();
    });
  });
});
