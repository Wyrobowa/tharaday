import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Tag } from './Tag.tsx';

describe('Tag', () => {
  it('renders label', () => {
    render(<Tag label="React" />);
    expect(screen.getByText('React')).toBeInTheDocument();
  });

  it('renders remove button when onRemove is provided', () => {
    render(<Tag label="React" onRemove={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Remove React' })).toBeInTheDocument();
  });

  it('calls onRemove when remove button is clicked', async () => {
    const onRemove = vi.fn();
    render(<Tag label="React" onRemove={onRemove} />);
    await userEvent.click(screen.getByRole('button', { name: 'Remove React' }));
    expect(onRemove).toHaveBeenCalledOnce();
  });

  it('calls onClick when clickable tag is clicked', async () => {
    const onClick = vi.fn();
    render(<Tag label="React" onClick={onClick} />);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('does not call onClick when disabled', async () => {
    const onClick = vi.fn();
    render(<Tag label="React" onClick={onClick} disabled />);
    const tag = screen.queryByRole('button');
    expect(tag).toBeNull();
  });

  it('forwards extra props', () => {
    render(<Tag label="React" data-testid="tag" />);
    expect(screen.getByTestId('tag')).toBeInTheDocument();
  });

  it('keeps the tag and remove buttons separate', async () => {
    const onClick = vi.fn();
    const onRemove = vi.fn();
    render(<Tag label="React" onClick={onClick} onRemove={onRemove} />);
    const tag = screen.getByRole('button', { name: 'React' });
    const remove = screen.getByRole('button', { name: 'Remove React' });
    expect(tag).not.toContainElement(remove);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledOnce();
    expect(onRemove).toHaveBeenCalledOnce();
  });
});
