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
    await userEvent.click(screen.getByRole('gridcell', { name: /\b1, \d{4}$/ }));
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

  describe('accessibility', () => {
    const day = (name: string) => screen.getByRole('gridcell', { name });

    it('names the field with its label and the chosen date', () => {
      render(<DatePicker label="Due date" value={new Date(2026, 0, 15)} />);
      expect(screen.getByRole('button', { name: 'Due date Jan 15, 2026' })).toBeInTheDocument();
    });

    it('moves focus to the chosen day on open, and back on Escape', async () => {
      render(<DatePicker value={new Date(2026, 0, 15)} />);
      const trigger = screen.getByRole('button');
      await userEvent.click(trigger);
      expect(day('Thursday, January 15, 2026')).toHaveFocus();
      expect(day('Thursday, January 15, 2026')).toHaveAttribute('aria-selected', 'true');
      await userEvent.keyboard('{Escape}');
      expect(trigger).toHaveFocus();
    });

    it.each([
      ['{ArrowRight}', 'Friday, January 16, 2026'],
      ['{ArrowLeft}', 'Wednesday, January 14, 2026'],
      ['{ArrowDown}', 'Thursday, January 22, 2026'],
      ['{ArrowUp}', 'Thursday, January 8, 2026'],
      ['{Home}', 'Sunday, January 11, 2026'],
      ['{End}', 'Saturday, January 17, 2026'],
      ['{PageUp}', 'Monday, December 15, 2025'],
      ['{PageDown}', 'Sunday, February 15, 2026'],
      ['{Shift>}{PageDown}{/Shift}', 'Friday, January 15, 2027'],
    ])('moves with %s', async (keys, expected) => {
      render(<DatePicker value={new Date(2026, 0, 15)} />);
      await userEvent.click(screen.getByRole('button'));
      await userEvent.keyboard(keys);
      expect(day(expected)).toHaveFocus();
    });

    it('stays within min and max', async () => {
      render(
        <DatePicker
          value={new Date(2026, 0, 15)}
          min={new Date(2026, 0, 14)}
          max={new Date(2026, 0, 16)}
        />
      );
      await userEvent.click(screen.getByRole('button'));
      await userEvent.keyboard('{ArrowDown}');
      expect(day('Friday, January 16, 2026')).toHaveFocus();
      expect(day('Saturday, January 17, 2026')).toHaveAttribute('aria-disabled', 'true');
    });

    it('does not choose a day outside min and max', async () => {
      const onChange = vi.fn();
      render(
        <DatePicker value={new Date(2026, 0, 15)} max={new Date(2026, 0, 16)} onChange={onChange} />
      );
      await userEvent.click(screen.getByRole('button'));
      await userEvent.click(day('Saturday, January 17, 2026'));
      expect(onChange).not.toHaveBeenCalled();
    });

    it('chooses a day with Enter and returns focus to the field', async () => {
      const onChange = vi.fn();
      render(<DatePicker value={new Date(2026, 0, 15)} onChange={onChange} />);
      await userEvent.click(screen.getByRole('button'));
      await userEvent.keyboard('{ArrowRight}{Enter}');
      expect(onChange).toHaveBeenCalledWith(new Date(2026, 0, 16));
      expect(screen.getByRole('button')).toHaveFocus();
    });
  });
});
