import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Dropdown } from './Dropdown.tsx';

// jsdom doesn't implement scrollIntoView
Element.prototype.scrollIntoView = vi.fn();

const options = [
  { value: 'a', label: 'Apple' },
  { value: 'b', label: 'Banana' },
  { value: 'c', label: 'Cherry', disabled: true },
];

describe('Dropdown', () => {
  it('renders the trigger button', () => {
    render(<Dropdown options={options} />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('shows placeholder when no value is selected', () => {
    render(<Dropdown options={options} placeholder="Pick a fruit" />);
    expect(screen.getByRole('button')).toHaveTextContent('Pick a fruit');
  });

  it('renders label and links it to the trigger', () => {
    render(<Dropdown options={options} label="Fruit" />);
    expect(screen.getByLabelText('Fruit')).toBeInTheDocument();
  });

  it('is closed by default', () => {
    render(<Dropdown options={options} />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('opens listbox on click', async () => {
    render(<Dropdown options={options} />);
    await userEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true');
  });

  it('shows all options when open', async () => {
    render(<Dropdown options={options} />);
    await userEvent.click(screen.getByRole('button'));
    expect(screen.getAllByRole('option')).toHaveLength(3);
  });

  it('selects an option on click and closes', async () => {
    render(<Dropdown options={options} />);
    await userEvent.click(screen.getByRole('button'));
    await userEvent.click(screen.getByRole('option', { name: 'Banana' }));
    expect(screen.getByRole('button')).toHaveTextContent('Banana');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('calls onChange when an option is selected', async () => {
    const onChange = vi.fn();
    render(<Dropdown options={options} onChange={onChange} />);
    await userEvent.click(screen.getByRole('button'));
    await userEvent.click(screen.getByRole('option', { name: 'Apple' }));
    expect(onChange).toHaveBeenCalledWith('a');
  });

  it('does not select a disabled option', async () => {
    const onChange = vi.fn();
    render(<Dropdown options={options} onChange={onChange} />);
    await userEvent.click(screen.getByRole('button'));
    await userEvent.click(screen.getByRole('option', { name: 'Cherry' }));
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole('button')).not.toHaveTextContent('Cherry');
  });

  it('closes on Escape key', async () => {
    render(<Dropdown options={options} />);
    await userEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('opens and navigates with ArrowDown', async () => {
    render(<Dropdown options={options} />);
    screen.getByRole('button').focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('is disabled when disabled prop is set', () => {
    render(<Dropdown options={options} disabled />);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('renders helper text', () => {
    render(<Dropdown options={options} helperText="Choose one" />);
    expect(screen.getByText('Choose one')).toBeInTheDocument();
  });

  it('sets aria-invalid when error is true', () => {
    render(<Dropdown options={options} error />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-invalid');
  });

  it('renders option icons when provided', async () => {
    const optionsWithIcons = [
      { value: 'a', label: 'Apple', icon: <span data-testid="icon-a">🍎</span> },
    ];
    render(<Dropdown options={optionsWithIcons} />);
    await userEvent.click(screen.getByRole('button'));
    expect(screen.getByTestId('icon-a')).toBeInTheDocument();
  });
});
