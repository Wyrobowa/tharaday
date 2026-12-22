import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';

import { Link } from './Link.tsx';

describe('Link', () => {
  it('renders an anchor with its href', () => {
    render(<Link href="/docs">Docs</Link>);
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute('href', '/docs');
  });

  it('opens external links in a new tab safely and says so', () => {
    render(
      <Link href="https://example.com" external>
        Example
      </Link>
    );
    const link = // jsdom's name computation drops the space before the hidden text; browsers keep it.
      screen.getByRole('link', { name: /^Example ?\(opens in a new tab\)$/ });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('lets the external text and rel be changed', () => {
    render(
      <Link href="https://example.com" external externalLabel="(new tab)" rel="noopener">
        Example
      </Link>
    );
    const link = screen.getByRole('link', { name: /^Example ?\(new tab\)$/ });
    expect(link).toHaveAttribute('rel', 'noopener');
  });

  it('leaves target alone for normal links', () => {
    render(<Link href="/docs">Docs</Link>);
    expect(screen.getByRole('link', { name: 'Docs' })).not.toHaveAttribute('target');
  });

  it('renders a custom component with the same props', () => {
    const RouterLink = ({ to, children, ...props }: { to: string; children: ReactNode }) => (
      <a href={`#${to}`} {...props}>
        {children}
      </a>
    );
    render(
      <Link as={RouterLink} {...{ to: '/home' }}>
        Home
      </Link>
    );
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '#/home');
  });

  it('is reachable with Tab and fires onClick', async () => {
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
    render(
      <>
        <Link href="/a" onClick={onClick}>
          A
        </Link>
        <Link href="/b">B</Link>
      </>
    );
    await userEvent.tab();
    expect(screen.getByRole('link', { name: 'A' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledOnce();
    await userEvent.tab();
    expect(screen.getByRole('link', { name: 'B' })).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(screen.getByRole('link', { name: 'A' })).toHaveFocus();
  });
});
