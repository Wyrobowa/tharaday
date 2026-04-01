import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Header } from './Header.tsx';

describe('Header', () => {
  it('renders a header element', () => {
    render(<Header />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  it('renders title when provided', () => {
    render(<Header title="My App" />);
    expect(screen.getByText('My App')).toBeInTheDocument();
  });

  it('renders logo when provided', () => {
    render(<Header logo={<img src="logo.png" alt="Logo" />} />);
    expect(screen.getByRole('img', { name: 'Logo' })).toBeInTheDocument();
  });

  it('renders Log in button when onLogin is provided and no user', () => {
    render(<Header onLogin={() => {}} />);
    expect(screen.getByRole('button', { name: 'Log in' })).toBeInTheDocument();
  });

  it('renders Sign up button when onCreateAccount is provided and no user', () => {
    render(<Header onCreateAccount={() => {}} />);
    expect(screen.getByRole('button', { name: 'Sign up' })).toBeInTheDocument();
  });

  it('calls onLogin when Log in is clicked', async () => {
    const onLogin = vi.fn();
    render(<Header onLogin={onLogin} />);
    await userEvent.click(screen.getByRole('button', { name: 'Log in' }));
    expect(onLogin).toHaveBeenCalledTimes(1);
  });

  it('calls onCreateAccount when Sign up is clicked', async () => {
    const onCreateAccount = vi.fn();
    render(<Header onCreateAccount={onCreateAccount} />);
    await userEvent.click(screen.getByRole('button', { name: 'Sign up' }));
    expect(onCreateAccount).toHaveBeenCalledTimes(1);
  });

  it('renders welcome message with user name when user is provided', () => {
    render(<Header user={{ name: 'Alice' }} onLogout={() => {}} />);
    expect(screen.getByText(/Welcome/)).toBeInTheDocument();
    expect(screen.getByText('Alice')).toBeInTheDocument();
  });

  it('renders Log out button when user is provided', () => {
    render(<Header user={{ name: 'Alice' }} onLogout={() => {}} />);
    expect(screen.getByRole('button', { name: 'Log out' })).toBeInTheDocument();
  });

  it('calls onLogout when Log out is clicked', async () => {
    const onLogout = vi.fn();
    render(<Header user={{ name: 'Alice' }} onLogout={onLogout} />);
    await userEvent.click(screen.getByRole('button', { name: 'Log out' }));
    expect(onLogout).toHaveBeenCalledTimes(1);
  });

  it('does not render Log in or Sign up when user is present', () => {
    render(<Header user={{ name: 'Alice' }} onLogin={() => {}} onCreateAccount={() => {}} />);
    expect(screen.queryByRole('button', { name: 'Log in' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Sign up' })).not.toBeInTheDocument();
  });
});
