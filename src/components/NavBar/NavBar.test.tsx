import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { NavBar } from './NavBar.tsx';

const items = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact', disabled: true },
];

describe('NavBar', () => {
  it('renders a nav landmark', () => {
    render(<NavBar items={items} />);
    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });

  it('renders all nav items', () => {
    render(<NavBar items={items} />);
    expect(screen.getByRole('button', { name: 'Home' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'About' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Contact' })).toBeInTheDocument();
  });

  it('marks the active item with aria-current="page"', () => {
    render(<NavBar items={items} activeId="about" />);
    expect(screen.getByRole('button', { name: 'About' })).toHaveAttribute('aria-current', 'page');
  });

  it('does not set aria-current on inactive items', () => {
    render(<NavBar items={items} activeId="about" />);
    expect(screen.getByRole('button', { name: 'Home' })).not.toHaveAttribute('aria-current');
  });

  it('calls onItemClick with the item id when clicked', async () => {
    const onItemClick = vi.fn();
    render(<NavBar items={items} onItemClick={onItemClick} />);
    await userEvent.click(screen.getByRole('button', { name: 'Home' }));
    expect(onItemClick).toHaveBeenCalledWith('home', items[0]);
  });

  it('does not call onItemClick for disabled items', async () => {
    const onItemClick = vi.fn();
    render(<NavBar items={items} onItemClick={onItemClick} />);
    await userEvent.click(screen.getByRole('button', { name: 'Contact' }));
    expect(onItemClick).not.toHaveBeenCalled();
  });

  it('renders logo when provided', () => {
    render(<NavBar items={items} logo={<img src="logo.png" alt="Logo" />} />);
    expect(screen.getByRole('img', { name: 'Logo' })).toBeInTheDocument();
  });

  it('renders actions when provided', () => {
    render(<NavBar items={items} actions={<button>Sign in</button>} />);
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument();
  });

  it('disables the disabled nav item button', () => {
    render(<NavBar items={items} />);
    expect(screen.getByRole('button', { name: 'Contact' })).toBeDisabled();
  });

  describe('links', () => {
    const linkItems = [
      { id: 'home', label: 'Home', href: '/' },
      { id: 'docs', label: 'Docs', href: '/docs' },
      { id: 'beta', label: 'Beta', href: '/beta', disabled: true },
    ];

    it('renders items with href as links', () => {
      render(<NavBar items={linkItems} activeId="docs" />);
      expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
      expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute('aria-current', 'page');
    });

    it('still calls onItemClick for links', async () => {
      const onItemClick = vi.fn();
      render(<NavBar items={linkItems} onItemClick={onItemClick} />);
      const link = screen.getByRole('link', { name: 'Docs' });
      link.addEventListener('click', (event) => event.preventDefault());
      await userEvent.click(link);
      expect(onItemClick).toHaveBeenCalledWith('docs', linkItems[1]);
    });

    it('renders a disabled item with href as a disabled button, not a link', () => {
      render(<NavBar items={linkItems} />);
      expect(screen.queryByRole('link', { name: 'Beta' })).toBeNull();
      expect(screen.getByRole('button', { name: 'Beta' })).toBeDisabled();
    });

    it('moves through links with Tab and Shift+Tab', async () => {
      render(<NavBar items={linkItems} />);
      await userEvent.tab();
      expect(screen.getByRole('link', { name: 'Home' })).toHaveFocus();
      await userEvent.tab();
      expect(screen.getByRole('link', { name: 'Docs' })).toHaveFocus();
      await userEvent.tab({ shift: true });
      expect(screen.getByRole('link', { name: 'Home' })).toHaveFocus();
    });
  });

  describe('vertical', () => {
    it('exposes its orientation', () => {
      render(<NavBar items={items} orientation="vertical" aria-label="Sidebar" />);
      expect(screen.getByRole('navigation', { name: 'Sidebar' })).toHaveAttribute(
        'data-orientation',
        'vertical'
      );
    });

    it('is horizontal by default', () => {
      render(<NavBar items={items} />);
      expect(screen.getByRole('navigation')).toHaveAttribute('data-orientation', 'horizontal');
    });

    it('names two navs apart', () => {
      render(
        <>
          <NavBar items={items} aria-label="Main" />
          <NavBar items={items} orientation="vertical" aria-label="Section" />
        </>
      );
      expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
      expect(screen.getByRole('navigation', { name: 'Section' })).toBeInTheDocument();
    });

    it('shows item icons without adding to the name', () => {
      render(
        <NavBar
          orientation="vertical"
          items={[{ id: 'home', label: 'Home', icon: <svg data-icon="home" /> }]}
        />
      );
      expect(screen.getByRole('button', { name: 'Home' })).toBeInTheDocument();
    });
  });
});
