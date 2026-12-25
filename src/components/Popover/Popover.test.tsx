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

  it('is a dialog by default', async () => {
    render(<Popover trigger={trigger}>{content}</Popover>);
    const button = screen.getByRole('button', { name: 'Open' });
    expect(button).toHaveAttribute('aria-haspopup', 'dialog');
    await userEvent.click(button);
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'false');
  });

  it('can hold a menu, named by labelledBy', async () => {
    render(
      <>
        <span id="menu-name">Actions</span>
        <Popover trigger={trigger} role="menu" labelledBy="menu-name">
          {content}
        </Popover>
      </>
    );
    const button = screen.getByRole('button', { name: 'Open' });
    expect(button).toHaveAttribute('aria-haspopup', 'menu');
    await userEvent.click(button);
    const menu = screen.getByRole('menu', { name: 'Actions' });
    expect(menu).not.toHaveAttribute('aria-modal');
  });

  it('is named by its trigger and returns focus there on Escape', async () => {
    render(
      <Popover trigger={<button type="button">Filters</button>}>
        <button type="button">Inside</button>
      </Popover>
    );
    await userEvent.click(screen.getByRole('button', { name: 'Filters' }));
    expect(screen.getByRole('dialog', { name: 'Filters' })).toBeInTheDocument();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Inside' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: 'Filters' })).toHaveFocus();
  });
});
