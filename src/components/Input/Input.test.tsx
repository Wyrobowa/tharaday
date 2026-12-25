import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ChangeEvent } from 'react';

import { Input } from './Input.tsx';

describe('Input', () => {
  it('renders a text input', () => {
    render(<Input />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('renders label and links it to the input', () => {
    render(<Input label="Email" />);
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
  });

  it('renders helper text', () => {
    render(<Input helperText="Enter your email" />);
    expect(screen.getByText('Enter your email')).toBeInTheDocument();
  });

  it('links helper text via aria-describedby', () => {
    render(<Input helperText="Hint" />);
    const input = screen.getByRole('textbox');
    const helperId = input.getAttribute('aria-describedby');
    expect(helperId).toBeTruthy();
    expect(document.getElementById(helperId!)).toHaveTextContent('Hint');
  });

  it('does not set aria-describedby when no helperText', () => {
    render(<Input />);
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-describedby');
  });

  it('passes placeholder through', () => {
    render(<Input placeholder="Search..." />);
    expect(screen.getByPlaceholderText('Search...')).toBeInTheDocument();
  });

  it('is disabled when disabled prop is set', () => {
    render(<Input disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('calls onChange when typing', async () => {
    const onChange = vi.fn();
    render(<Input onChange={onChange} />);
    await userEvent.type(screen.getByRole('textbox'), 'hello');
    expect(onChange).toHaveBeenCalled();
  });

  it('sets aria-invalid when error is true', () => {
    render(<Input error />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid');
  });

  it('does not set aria-invalid without error', () => {
    render(<Input />);
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid');
  });

  describe('type="password"', () => {
    it('hides the value and offers a show toggle', () => {
      render(<Input type="password" label="Password" />);
      expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password');
      expect(screen.getByRole('button', { name: 'Show password' })).toHaveAttribute(
        'aria-pressed',
        'false'
      );
    });

    it('toggles the value visible and back', async () => {
      render(<Input type="password" label="Password" />);
      const toggle = screen.getByRole('button', { name: 'Show password' });
      await userEvent.click(toggle);
      expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'text');
      expect(toggle).toHaveAttribute('aria-pressed', 'true');
      await userEvent.click(toggle);
      expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password');
    });

    it('reaches the toggle with Tab after the input', async () => {
      render(<Input type="password" label="Password" />);
      await userEvent.tab();
      expect(screen.getByLabelText('Password')).toHaveFocus();
      await userEvent.tab();
      expect(screen.getByRole('button', { name: 'Show password' })).toHaveFocus();
      await userEvent.tab({ shift: true });
      expect(screen.getByLabelText('Password')).toHaveFocus();
    });
  });

  describe('type="search"', () => {
    it('renders a searchbox with no clear button while empty', () => {
      render(<Input type="search" label="Search" />);
      expect(screen.getByRole('searchbox', { name: 'Search' })).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'Clear' })).toBeNull();
    });

    it('clears an uncontrolled value and keeps focus', async () => {
      const onChange = vi.fn();
      render(<Input type="search" label="Search" onChange={onChange} />);
      const box = screen.getByRole('searchbox', { name: 'Search' });
      await userEvent.type(box, 'cats');
      await userEvent.click(screen.getByRole('button', { name: 'Clear' }));
      expect(box).toHaveValue('');
      expect(box).toHaveFocus();
      expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ target: box }));
      expect(screen.queryByRole('button', { name: 'Clear' })).toBeNull();
    });

    it('asks a controlled owner to clear via onChange', async () => {
      const values: string[] = [];
      const onChange = vi.fn((event: ChangeEvent<HTMLInputElement>) => {
        values.push(event.target.value);
      });
      render(<Input type="search" label="Search" value="cats" onChange={onChange} />);
      await userEvent.click(screen.getByRole('button', { name: 'Clear' }));
      expect(onChange).toHaveBeenCalledOnce();
      expect(values).toEqual(['']);
    });

    it('has no clear button when disabled', () => {
      render(<Input type="search" label="Search" defaultValue="cats" disabled />);
      expect(screen.queryByRole('button', { name: 'Clear' })).toBeNull();
    });
  });

  describe('type="number"', () => {
    it('steps up and down with the buttons', async () => {
      const onChange = vi.fn();
      render(<Input type="number" label="Guests" defaultValue="2" onChange={onChange} />);
      const input = screen.getByRole('spinbutton', { name: 'Guests' });
      await userEvent.click(screen.getByRole('button', { name: 'Increase' }));
      expect(input).toHaveValue(3);
      await userEvent.click(screen.getByRole('button', { name: 'Decrease' }));
      await userEvent.click(screen.getByRole('button', { name: 'Decrease' }));
      expect(input).toHaveValue(1);
      expect(onChange).toHaveBeenCalledTimes(3);
    });

    it('respects min, max and step', async () => {
      render(<Input type="number" label="Guests" defaultValue="5" min={0} max={10} step={5} />);
      const increase = screen.getByRole('button', { name: 'Increase' });
      await userEvent.click(increase);
      await userEvent.click(increase);
      expect(screen.getByRole('spinbutton', { name: 'Guests' })).toHaveValue(10);
    });

    it('keeps the step buttons out of the tab order', async () => {
      render(<Input type="number" label="Guests" />);
      await userEvent.tab();
      expect(screen.getByRole('spinbutton', { name: 'Guests' })).toHaveFocus();
      await userEvent.tab();
      expect(document.body).toHaveFocus();
    });

    it('disables the step buttons when the input is disabled', () => {
      render(<Input type="number" label="Guests" disabled />);
      expect(screen.getByRole('button', { name: 'Increase' })).toBeDisabled();
      expect(screen.getByRole('button', { name: 'Decrease' })).toBeDisabled();
    });
  });

  it('keeps both the given description and the helper text', () => {
    render(
      <>
        <span id="extra">Extra</span>
        <Input label="Email" helperText="Work address" aria-describedby="extra" />
      </>
    );
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('Extra Work address');
  });
});
