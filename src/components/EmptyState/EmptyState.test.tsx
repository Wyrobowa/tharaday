import { render, screen } from '@testing-library/react';

import { EmptyState } from './EmptyState.tsx';

describe('EmptyState', () => {
  it('renders title', () => {
    render(<EmptyState title="No results" />);
    expect(screen.getByText('No results')).toBeInTheDocument();
  });

  it('renders description when provided', () => {
    render(<EmptyState title="No results" description="Try a different search." />);
    expect(screen.getByText('Try a different search.')).toBeInTheDocument();
  });

  it('does not render description when omitted', () => {
    render(<EmptyState title="No results" />);
    expect(screen.queryByText('Try a different search.')).toBeNull();
  });

  it('renders action when provided', () => {
    render(<EmptyState title="No results" action={<button>Reset</button>} />);
    expect(screen.getByRole('button', { name: 'Reset' })).toBeInTheDocument();
  });

  it('forwards extra props', () => {
    render(<EmptyState title="No results" data-testid="empty" />);
    expect(screen.getByTestId('empty')).toBeInTheDocument();
  });
});
