import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Select } from './Select.tsx';

const options = [
  { value: 'a', label: 'Option A' },
  { value: 'b', label: 'Option B' },
  { value: 'c', label: 'Option C', disabled: true },
];

describe('Select', () => {
  it('renders a combobox', () => {
    render(<Select options={options} />);
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('renders label and links it to the select', () => {
    render(<Select options={options} label="Country" />);
    expect(screen.getByLabelText('Country')).toBeInTheDocument();
  });

  it('renders options from the options prop', () => {
    render(<Select options={options} />);
    expect(screen.getByRole('option', { name: 'Option A' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Option B' })).toBeInTheDocument();
  });

  it('renders children when options prop is not provided', () => {
    render(
      <Select>
        <option value="x">Choice X</option>
      </Select>
    );
    expect(screen.getByRole('option', { name: 'Choice X' })).toBeInTheDocument();
  });

  it('renders disabled options', () => {
    render(<Select options={options} />);
    expect(screen.getByRole('option', { name: 'Option C' })).toBeDisabled();
  });

  it('renders helper text', () => {
    render(<Select options={options} helperText="Pick one" />);
    expect(screen.getByText('Pick one')).toBeInTheDocument();
  });

  it('is disabled when disabled prop is set', () => {
    render(<Select options={options} disabled />);
    expect(screen.getByRole('combobox')).toBeDisabled();
  });

  it('calls onChange when selection changes', async () => {
    const onChange = vi.fn();
    render(<Select options={options} onChange={onChange} />);
    await userEvent.selectOptions(screen.getByRole('combobox'), 'Option B');
    expect(onChange).toHaveBeenCalled();
  });

  it('sets aria-invalid when error is true', () => {
    render(<Select options={options} error />);
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-invalid');
  });
});
