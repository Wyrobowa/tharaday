import { render } from '@testing-library/react';

import { Skeleton } from './Skeleton.tsx';

describe('Skeleton', () => {
  it('renders a div', () => {
    const { container } = render(<Skeleton />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('is aria-hidden by default', () => {
    const { container } = render(<Skeleton />);
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('allows overriding aria-hidden', () => {
    const { container } = render(<Skeleton aria-hidden={false} />);
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'false');
  });

  it('applies rectangular variant class by default', () => {
    const { container } = render(<Skeleton />);
    expect(container.firstChild).toHaveClass('rectangular');
  });

  it('applies circular variant class', () => {
    const { container } = render(<Skeleton variant="circular" />);
    expect(container.firstChild).toHaveClass('circular');
  });

  it('applies text variant class', () => {
    const { container } = render(<Skeleton variant="text" />);
    expect(container.firstChild).toHaveClass('text');
  });

  it('applies pulse animation class by default', () => {
    const { container } = render(<Skeleton />);
    expect(container.firstChild).toHaveClass('pulse');
  });

  it('applies wave animation class', () => {
    const { container } = render(<Skeleton animation="wave" />);
    expect(container.firstChild).toHaveClass('wave');
  });

  it('applies no animation class when animation="none"', () => {
    const { container } = render(<Skeleton animation="none" />);
    expect(container.firstChild).not.toHaveClass('pulse');
    expect(container.firstChild).not.toHaveClass('wave');
  });

  it('applies custom width as inline style', () => {
    const { container } = render(<Skeleton width="200px" />);
    expect((container.firstChild as HTMLElement).style.width).toBe('200px');
  });

  it('applies custom height as inline style', () => {
    const { container } = render(<Skeleton height="40px" />);
    expect((container.firstChild as HTMLElement).style.height).toBe('40px');
  });
});
