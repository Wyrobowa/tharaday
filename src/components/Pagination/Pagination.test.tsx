import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Pagination } from './Pagination.tsx';

describe('Pagination', () => {
  it('renders nothing when count is 0', () => {
    const { container } = render(<Pagination count={0} onPageChange={vi.fn()} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders a nav landmark', () => {
    render(<Pagination count={5} onPageChange={vi.fn()} />);
    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });

  it('renders page buttons', () => {
    render(<Pagination count={3} onPageChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Page 1, current page' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Page 2' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Page 3' })).toBeInTheDocument();
  });

  it('marks the current page with aria-current="page"', () => {
    render(<Pagination count={5} defaultPage={2} onPageChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Page 2, current page' })).toHaveAttribute(
      'aria-current',
      'page'
    );
  });

  it('calls onPageChange when a page is clicked', async () => {
    const onPageChange = vi.fn();
    render(<Pagination count={5} onPageChange={onPageChange} />);
    await userEvent.click(screen.getByRole('button', { name: 'Page 3' }));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('disables First and Prev buttons on first page', () => {
    render(<Pagination count={5} defaultPage={1} onPageChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Go to first page' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Go to previous page' })).toBeDisabled();
  });

  it('disables Next and Last buttons on last page', () => {
    render(<Pagination count={5} defaultPage={5} onPageChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Go to next page' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Go to last page' })).toBeDisabled();
  });

  it('advances page with Next button', async () => {
    const onPageChange = vi.fn();
    render(<Pagination count={5} defaultPage={2} onPageChange={onPageChange} />);
    await userEvent.click(screen.getByRole('button', { name: 'Go to next page' }));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('goes back with Prev button', async () => {
    const onPageChange = vi.fn();
    render(<Pagination count={5} defaultPage={3} onPageChange={onPageChange} />);
    await userEvent.click(screen.getByRole('button', { name: 'Go to previous page' }));
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it('disables all buttons when disabled prop is set', () => {
    render(<Pagination count={5} defaultPage={3} disabled onPageChange={vi.fn()} />);
    const buttons = screen.getAllByRole('button');
    buttons.forEach((btn) => expect(btn).toBeDisabled());
  });
});
