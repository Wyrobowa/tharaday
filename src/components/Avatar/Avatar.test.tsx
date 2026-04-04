import { fireEvent, render, screen } from '@testing-library/react';

import { Avatar } from './Avatar.tsx';

describe('Avatar', () => {
  it('renders an image when src is provided', () => {
    render(<Avatar src="photo.jpg" alt="Alice" />);
    expect(screen.getByRole('img', { name: 'Alice' })).toBeInTheDocument();
  });

  it('shows initials from name when no src', () => {
    render(<Avatar name="Alice Doe" />);
    expect(screen.getByText('AD')).toBeInTheDocument();
  });

  it('exposes initials container as an image with accessible name', () => {
    render(<Avatar name="Alice Doe" />);
    expect(screen.getByRole('img', { name: 'Alice Doe' })).toBeInTheDocument();
  });

  it('exposes custom fallback container as an image with accessible name', () => {
    render(<Avatar fallback="AB" alt="Alice" />);
    expect(screen.getByRole('img', { name: 'Alice' })).toBeInTheDocument();
  });

  it('shows only two initials for multi-word names', () => {
    render(<Avatar name="First Middle Last" />);
    expect(screen.getByText('FM')).toBeInTheDocument();
  });

  it('renders custom fallback when provided', () => {
    render(<Avatar fallback="AB" />);
    expect(screen.getByText('AB')).toBeInTheDocument();
  });

  it('renders a default icon svg when no src, name, or fallback', () => {
    const { container } = render(<Avatar />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('falls back to initials when image fails to load', () => {
    render(<Avatar src="broken.jpg" name="Bob Smith" />);
    fireEvent.error(screen.getByRole('img'));
    expect(screen.getByText('BS')).toBeInTheDocument();
  });
});
