import { render, screen } from '@testing-library/react';

import * as icons from './icons.tsx';
import { CloseIcon, SearchIcon } from './icons.tsx';

describe('icons', () => {
  it('are decorative by default', () => {
    const { container } = render(<SearchIcon />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('img')).toBeNull();
  });

  it('get an accessible name from title', () => {
    render(<CloseIcon title="Close" />);
    expect(screen.getByRole('img', { name: 'Close' })).toBeInTheDocument();
  });

  it('use size for width and height', () => {
    render(<CloseIcon title="Close" size={10} />);
    const svg = screen.getByRole('img', { name: 'Close' });
    expect(svg).toHaveAttribute('width', '10');
    expect(svg).toHaveAttribute('height', '10');
  });

  it('default to 1em so they follow font size', () => {
    render(<CloseIcon title="Close" />);
    expect(screen.getByRole('img', { name: 'Close' })).toHaveAttribute('width', '1em');
  });

  it('pass through other svg props', () => {
    render(<CloseIcon title="Close" className="extra" />);
    expect(screen.getByRole('img', { name: 'Close' })).toHaveClass('extra');
  });

  it('every icon renders and has a display name', () => {
    for (const [name, Icon] of Object.entries(icons)) {
      const { unmount } = render(<Icon title={name} />);
      expect(screen.getByRole('img', { name })).toBeInTheDocument();
      expect(Icon.displayName).toBe(name);
      unmount();
    }
  });
});
