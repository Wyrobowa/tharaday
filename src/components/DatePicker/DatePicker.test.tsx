import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { DatePicker } from './DatePicker.tsx';

describe('DatePicker', () => {
  it('renders placeholder when no value', () => {
    render(<DatePicker placeholder="Pick a date" />);
    expect(screen.getByText('Pick a date')).toBeInTheDocument();
  });

  it('renders formatted value when provided', () => {
    render(<DatePicker value={new Date(2026, 0, 15)} />);
    expect(screen.getByText('Jan 15, 2026')).toBeInTheDocument();
  });

  it('renders label when provided', () => {
    render(<DatePicker label="Due date" />);
    expect(screen.getByText('Due date')).toBeInTheDocument();
  });

  it('opens calendar on trigger click', async () => {
    render(<DatePicker />);
    await userEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('closes calendar on Escape', async () => {
    render(<DatePicker />);
    await userEvent.click(screen.getByRole('button'));
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('calls onChange when a day is selected', async () => {
    const onChange = vi.fn();
    render(<DatePicker onChange={onChange} />);
    await userEvent.click(screen.getByRole('button'));
    const dayButtons = screen
      .getAllByRole('button')
      .filter((b) => /^\d+$/.test(b.textContent ?? ''));
    await userEvent.click(dayButtons[0]);
    expect(onChange).toHaveBeenCalledOnce();
    expect(onChange.mock.calls[0][0]).toBeInstanceOf(Date);
  });

  it('does not open when disabled', async () => {
    render(<DatePicker disabled />);
    await userEvent.click(screen.getByRole('button'));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('navigates to previous month', async () => {
    render(<DatePicker value={new Date(2026, 3, 1)} />);
    await userEvent.click(screen.getByRole('button', { name: 'Apr 1, 2026' }));
    const monthYear = screen.getByText('April 2026');
    expect(monthYear).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Previous month' }));
    expect(screen.getByText('March 2026')).toBeInTheDocument();
  });
});
