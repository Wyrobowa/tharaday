import { render, screen } from '@testing-library/react';

import { Loader } from './Loader.tsx';

describe('Loader', () => {
  it('renders with role="status"', () => {
    render(<Loader />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('has aria-label="Loading"', () => {
    render(<Loader />);
    expect(screen.getByRole('status')).toHaveAttribute('aria-label', 'Loading');
  });

  it('applies md size class by default', () => {
    const { container } = render(<Loader />);
    expect(container.firstChild).toHaveClass('md');
  });

  it('applies sm size class', () => {
    const { container } = render(<Loader size="sm" />);
    expect(container.firstChild).toHaveClass('sm');
  });

  it('applies lg size class', () => {
    const { container } = render(<Loader size="lg" />);
    expect(container.firstChild).toHaveClass('lg');
  });

  it('applies neutral intent class by default', () => {
    const { container } = render(<Loader />);
    expect(container.firstChild).toHaveClass('neutral');
  });

  it('applies info intent class', () => {
    const { container } = render(<Loader intent="info" />);
    expect(container.firstChild).toHaveClass('info');
  });

  it('applies danger intent class', () => {
    const { container } = render(<Loader intent="danger" />);
    expect(container.firstChild).toHaveClass('danger');
  });

  it('forwards className', () => {
    const { container } = render(<Loader className="custom" />);
    expect(container.firstChild).toHaveClass('custom');
  });
});
