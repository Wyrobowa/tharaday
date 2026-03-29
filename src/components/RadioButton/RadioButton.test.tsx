import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { RadioButton } from './RadioButton.tsx';

describe('RadioButton', () => {
  it('renders a radio input', () => {
    render(<RadioButton />);
    expect(screen.getByRole('radio')).toBeInTheDocument();
  });

  it('renders label and links it to the input', () => {
    render(<RadioButton label="Option A" />);
    expect(screen.getByLabelText('Option A')).toBeInTheDocument();
  });

  it('renders helper text', () => {
    render(<RadioButton helperText="Recommended" />);
    expect(screen.getByText('Recommended')).toBeInTheDocument();
  });

  it('links helper text via aria-describedby', () => {
    render(<RadioButton helperText="Hint" />);
    const input = screen.getByRole('radio');
    const helperId = input.getAttribute('aria-describedby');
    expect(helperId).toBeTruthy();
    expect(document.getElementById(helperId!)).toHaveTextContent('Hint');
  });

  it('is disabled when disabled prop is set', () => {
    render(<RadioButton disabled />);
    expect(screen.getByRole('radio')).toBeDisabled();
  });

  it('is checked when defaultChecked', () => {
    render(<RadioButton defaultChecked />);
    expect(screen.getByRole('radio')).toBeChecked();
  });

  it('calls onChange when selected', async () => {
    const onChange = vi.fn();
    render(<RadioButton onChange={onChange} />);
    await userEvent.click(screen.getByRole('radio'));
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('sets aria-invalid when error is true', () => {
    render(<RadioButton error />);
    expect(screen.getByRole('radio')).toHaveAttribute('aria-invalid');
  });
});
