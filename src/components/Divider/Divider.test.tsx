import { render } from '@testing-library/react';

import { Divider } from './Divider.tsx';

describe('Divider', () => {
  it('renders a horizontal rule by default', () => {
    const { container } = render(<Divider />);
    expect(container.querySelector('hr')).toBeInTheDocument();
  });

  it('renders a div with role="separator" when vertical', () => {
    const { container } = render(<Divider orientation="vertical" />);
    expect(container.querySelector('hr')).not.toBeInTheDocument();
    expect(container.querySelector('[role="separator"]')).toBeInTheDocument();
  });

  it('sets aria-orientation="vertical" for vertical divider', () => {
    const { container } = render(<Divider orientation="vertical" />);
    expect(container.querySelector('[role="separator"]')).toHaveAttribute(
      'aria-orientation',
      'vertical'
    );
  });

  it('applies custom thickness as inline CSS variable', () => {
    const { container } = render(<Divider thickness={4} />);
    const el = container.firstChild as HTMLElement;
    expect(el.style.getPropertyValue('--divider-thickness')).toBe('4px');
  });

  it('applies string thickness directly', () => {
    const { container } = render(<Divider thickness="0.25rem" />);
    const el = container.firstChild as HTMLElement;
    expect(el.style.getPropertyValue('--divider-thickness')).toBe('0.25rem');
  });

  it('forwards className', () => {
    const { container } = render(<Divider className="custom" />);
    expect(container.firstChild).toHaveClass('custom');
  });
});
