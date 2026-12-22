import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { SegmentedControl } from './SegmentedControl.tsx';

const options = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
];

describe('SegmentedControl', () => {
  it('is a labelled radio group with the first option chosen by default', () => {
    render(<SegmentedControl options={options} label="View" />);
    expect(screen.getByRole('radiogroup', { name: 'View' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Day' })).toBeChecked();
    expect(screen.getAllByRole('radio')).toHaveLength(3);
  });

  it('uses aria-label when there is no visible label', () => {
    render(<SegmentedControl options={options} aria-label="View" />);
    expect(screen.getByRole('radiogroup', { name: 'View' })).toBeInTheDocument();
  });

  it('chooses on click and calls onChange', async () => {
    const onChange = vi.fn();
    render(<SegmentedControl options={options} label="View" onChange={onChange} />);
    await userEvent.click(screen.getByText('Week'));
    expect(screen.getByRole('radio', { name: 'Week' })).toBeChecked();
    expect(onChange).toHaveBeenCalledWith('week');
  });

  it('follows a controlled value', async () => {
    const onChange = vi.fn();
    render(<SegmentedControl options={options} label="View" value="month" onChange={onChange} />);
    await userEvent.click(screen.getByText('Day'));
    expect(onChange).toHaveBeenCalledWith('day');
    expect(screen.getByRole('radio', { name: 'Month' })).toBeChecked();
  });

  it('moves with the arrow keys, like a radio group', async () => {
    const onChange = vi.fn();
    render(
      <SegmentedControl options={options} label="View" defaultValue="week" onChange={onChange} />
    );
    await userEvent.tab();
    expect(screen.getByRole('radio', { name: 'Week' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('radio', { name: 'Month' })).toBeChecked();
    expect(onChange).toHaveBeenLastCalledWith('month');
  });

  it('is one tab stop', async () => {
    render(
      <>
        <SegmentedControl options={options} label="View" />
        <button type="button">After</button>
      </>
    );
    await userEvent.tab();
    expect(screen.getByRole('radio', { name: 'Day' })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(screen.getByRole('radio', { name: 'Day' })).toHaveFocus();
  });

  it('disables single options or the whole control', () => {
    const { rerender } = render(
      <SegmentedControl
        options={[...options, { value: 'year', label: 'Year', disabled: true }]}
        label="View"
      />
    );
    expect(screen.getByRole('radio', { name: 'Year' })).toBeDisabled();
    expect(screen.getByRole('radio', { name: 'Day' })).toBeEnabled();
    rerender(<SegmentedControl options={options} label="View" disabled />);
    screen.getAllByRole('radio').forEach((radio) => expect(radio).toBeDisabled());
  });

  it('names icon-only options', () => {
    render(
      <SegmentedControl
        aria-label="Layout"
        options={[
          { value: 'list', label: '☰', 'aria-label': 'List' },
          { value: 'grid', label: '▦', 'aria-label': 'Grid' },
        ]}
      />
    );
    expect(screen.getByRole('radio', { name: 'Grid' })).toBeInTheDocument();
  });

  it('submits with a form', () => {
    render(
      <form aria-label="Settings">
        <SegmentedControl options={options} label="View" name="view" defaultValue="month" />
      </form>
    );
    const data = new FormData(screen.getByRole('form', { name: 'Settings' }) as HTMLFormElement);
    expect(data.get('view')).toBe('month');
  });
});
