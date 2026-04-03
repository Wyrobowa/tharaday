import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Button } from '../Button/Button.tsx';
import { Popover } from './Popover.tsx';

const trigger = <Button>Open</Button>;
const content = <p>Popover content</p>;

describe('Popover', () => {
  it('renders trigger', () => {
    render(<Popover trigger={trigger}>{content}</Popover>);
    expect(screen.getByRole('button', { name: 'Open' })).toBeInTheDocument();
  });

  it('content is hidden by default', () => {
    render(<Popover trigger={trigger}>{content}</Popover>);
    expect(screen.getByRole('dialog', { hidden: true })).toHaveAttribute('aria-hidden', 'true');
  });

  it('shows content when trigger is clicked', async () => {
    render(<Popover trigger={trigger}>{content}</Popover>);
    await userEvent.click(screen.getByRole('button', { name: 'Open' }));
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-hidden', 'false');
  });

  it('hides content when trigger is clicked again', async () => {
    render(<Popover trigger={trigger}>{content}</Popover>);
    await userEvent.click(screen.getByRole('button', { name: 'Open' }));
    await userEvent.click(screen.getByRole('button', { name: 'Open' }));
    expect(screen.getByRole('dialog', { hidden: true })).toHaveAttribute('aria-hidden', 'true');
  });

  it('closes on Escape', async () => {
    render(<Popover trigger={trigger}>{content}</Popover>);
    await userEvent.click(screen.getByRole('button', { name: 'Open' }));
    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('dialog', { hidden: true })).toHaveAttribute('aria-hidden', 'true');
  });
});
