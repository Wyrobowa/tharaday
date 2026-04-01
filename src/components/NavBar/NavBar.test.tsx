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
});
