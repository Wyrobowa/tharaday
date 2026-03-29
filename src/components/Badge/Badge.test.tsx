import { render, screen } from '@testing-library/react';

import { Badge } from './Badge.tsx';

describe('Badge', () => {
  it('renders children', () => {
    render(<Badge>New</Badge>);
    expect(screen.getByText('New')).toBeInTheDocument();
  });

  it('forwards extra props', () => {
    render(<Badge data-testid="badge">Label</Badge>);
    expect(screen.getByTestId('badge')).toBeInTheDocument();
  });
});
