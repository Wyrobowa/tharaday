import { render, screen } from '@testing-library/react';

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
});
