import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Slider } from './Slider.tsx';

describe('Slider', () => {
  it('renders a range input', () => {
    render(<Slider />);
    expect(screen.getByRole('slider')).toBeInTheDocument();
  });

  it('renders label and links it to the slider', () => {
    render(<Slider label="Volume" />);
    expect(screen.getByLabelText('Volume')).toBeInTheDocument();
  });

  it('uses default min=0 and max=100', () => {
    render(<Slider />);
    const slider = screen.getByRole('slider');
    expect(slider).toHaveAttribute('min', '0');
    expect(slider).toHaveAttribute('max', '100');
  });

  it('forwards min and max props', () => {
    render(<Slider min={10} max={50} />);
    const slider = screen.getByRole('slider');
    expect(slider).toHaveAttribute('min', '10');
    expect(slider).toHaveAttribute('max', '50');
  });

  it('renders helper text', () => {
    render(<Slider helperText="Adjust the level" />);
    expect(screen.getByText('Adjust the level')).toBeInTheDocument();
  });

  it('shows current value when showValue is true', () => {
    render(<Slider defaultValue={30} showValue />);
    expect(screen.getByText('30')).toBeInTheDocument();
  });

  it('is disabled when disabled prop is set', () => {
    render(<Slider disabled />);
    expect(screen.getByRole('slider')).toBeDisabled();
  });

  it('renders two sliders for a range (dual) value', () => {
    render(<Slider defaultValue={[20, 80]} />);
    expect(screen.getAllByRole('slider')).toHaveLength(2);
  });

  it('renders a number input when showInputs is true', () => {
    render(<Slider showInputs />);
    expect(screen.getByRole('spinbutton')).toBeInTheDocument();
  });

  it('renders two number inputs for dual range with showInputs', () => {
    render(<Slider defaultValue={[20, 80]} showInputs />);
    expect(screen.getAllByRole('spinbutton')).toHaveLength(2);
  });

  it('labels the dual range inputs correctly', () => {
    render(<Slider defaultValue={[20, 80]} showInputs label="Price" />);
    expect(screen.getByLabelText('Price minimum input')).toBeInTheDocument();
    expect(screen.getByLabelText('Price maximum input')).toBeInTheDocument();
  });

  it('names each handle, and leaves its own value to be read', () => {
    render(<Slider label="Price" defaultValue={[10, 90]} showValue />);
    expect(screen.getByRole('slider', { name: 'Price minimum' })).toHaveValue('10');
    expect(screen.getByRole('slider', { name: 'Price maximum' })).toHaveValue('90');
    expect(screen.getByRole('slider', { name: 'Price minimum' })).not.toHaveAttribute(
      'aria-valuetext'
    );
  });

  describe('thumb movement', () => {
    it('allows sliding above defaultValue in non-dual mode', () => {
      render(<Slider defaultValue={45} max={100} showValue />);
      fireEvent.change(screen.getByRole('slider'), { target: { value: '70' } });
      expect(screen.getByText('70')).toBeInTheDocument();
    });

    it('allows sliding below defaultValue in non-dual mode', () => {
      render(<Slider defaultValue={45} showValue />);
      fireEvent.change(screen.getByRole('slider'), { target: { value: '20' } });
      expect(screen.getByText('20')).toBeInTheDocument();
    });

    it('clamps start thumb to end thumb position in dual mode', () => {
      render(<Slider defaultValue={[20, 60]} showValue />);
      const [start] = screen.getAllByRole('slider');
      fireEvent.change(start, { target: { value: '80' } });
      expect(screen.getByText('60 - 60')).toBeInTheDocument();
    });

    it('clamps end thumb to start thumb position in dual mode', () => {
      render(<Slider defaultValue={[40, 80]} showValue />);
      const [, end] = screen.getAllByRole('slider');
      fireEvent.change(end, { target: { value: '10' } });
      expect(screen.getByText('40 - 40')).toBeInTheDocument();
    });

    it('calls onValueChange with updated value', () => {
      const onValueChange = vi.fn();
      render(<Slider defaultValue={45} onValueChange={onValueChange} />);
      fireEvent.change(screen.getByRole('slider'), { target: { value: '70' } });
      expect(onValueChange).toHaveBeenCalledWith(70);
    });

    it('calls onValueChange with a pair for dual sliders', () => {
      const onValueChange = vi.fn();
      render(<Slider defaultValue={[20, 60]} onValueChange={onValueChange} />);
      const [start] = screen.getAllByRole('slider');
      fireEvent.change(start, { target: { value: '30' } });
      expect(onValueChange).toHaveBeenCalledWith([30, 60]);
    });
  });

  describe('controlled mode', () => {
    it('uses value prop instead of internal state', () => {
      render(<Slider value={70} onValueChange={vi.fn()} showValue />);
      expect(screen.getByText('70')).toBeInTheDocument();
    });

    it('reflects updated value prop on re-render', () => {
      const { rerender } = render(<Slider value={40} onValueChange={vi.fn()} showValue />);
      rerender(<Slider value={80} onValueChange={vi.fn()} showValue />);
      expect(screen.getByText('80')).toBeInTheDocument();
    });
  });

  describe('showInputs', () => {
    it('tracks typed value in number input while editing', async () => {
      const user = userEvent.setup();
      render(<Slider defaultValue={45} showInputs />);
      const input = screen.getByRole('spinbutton');
      await user.clear(input);
      await user.type(input, '70');
      expect(input).toHaveValue(70);
    });

    it('commits number input value to slider on blur', async () => {
      const user = userEvent.setup();
      render(<Slider defaultValue={45} showInputs showValue />);
      const input = screen.getByRole('spinbutton');
      await user.clear(input);
      await user.type(input, '70');
      await user.tab();
      expect(screen.getByText('70')).toBeInTheDocument();
      expect(input).toHaveValue(70);
    });

    it('clamps out-of-range input to max on blur', async () => {
      const user = userEvent.setup();
      render(<Slider defaultValue={45} max={100} showInputs showValue />);
      const input = screen.getByRole('spinbutton');
      await user.clear(input);
      await user.type(input, '200');
      await user.tab();
      expect(screen.getByText('100')).toBeInTheDocument();
      expect(input).toHaveValue(100);
    });

    it('syncs number input with slider when slider moves while not editing', () => {
      render(<Slider defaultValue={45} showInputs />);
      fireEvent.change(screen.getByRole('slider'), { target: { value: '70' } });
      expect(screen.getByRole('spinbutton')).toHaveValue(70);
    });

    it('commits dual start input and updates start thumb', async () => {
      const user = userEvent.setup();
      render(<Slider defaultValue={[20, 80]} showInputs showValue />);
      const input = screen.getByLabelText('Slider minimum input');
      await user.clear(input);
      await user.type(input, '35');
      await user.tab();
      expect(screen.getByText('35 - 80')).toBeInTheDocument();
    });
  });
});
