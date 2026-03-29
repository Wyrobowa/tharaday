import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Tabs } from './Tabs.tsx';

const items = [
  { id: 'one', label: 'One', content: 'Panel One' },
  { id: 'two', label: 'Two', content: 'Panel Two' },
  { id: 'three', label: 'Three', content: 'Panel Three', disabled: true },
];

describe('Tabs', () => {
  it('renders a tablist with all tabs', () => {
    render(<Tabs items={items} />);
    expect(screen.getByRole('tablist')).toBeInTheDocument();
    expect(screen.getAllByRole('tab')).toHaveLength(3);
  });

  it('activates the first tab by default', () => {
    render(<Tabs items={items} />);
    expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute('aria-selected', 'true');
  });

  it('shows the panel of the active tab', () => {
    render(<Tabs items={items} />);
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Panel One');
  });

  it('activates defaultActiveId tab', () => {
    render(<Tabs items={items} defaultActiveId="two" />);
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('aria-selected', 'true');
  });

  it('switches tab on click', async () => {
    render(<Tabs items={items} />);
    await userEvent.click(screen.getByRole('tab', { name: 'Two' }));
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Panel Two');
  });

  it('does not activate a disabled tab on click', async () => {
    render(<Tabs items={items} />);
    await userEvent.click(screen.getByRole('tab', { name: 'Three' }));
    expect(screen.getByRole('tab', { name: 'Three' })).toHaveAttribute('aria-selected', 'false');
  });

  it('calls onChange when switching tabs', async () => {
    const onChange = vi.fn();
    render(<Tabs items={items} onChange={onChange} />);
    await userEvent.click(screen.getByRole('tab', { name: 'Two' }));
    expect(onChange).toHaveBeenCalledWith('two');
  });

  it('navigates with ArrowRight key', async () => {
    render(<Tabs items={items} />);
    screen.getByRole('tab', { name: 'One' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('aria-selected', 'true');
  });

  it('navigates with ArrowLeft key', async () => {
    render(<Tabs items={items} defaultActiveId="two" />);
    screen.getByRole('tab', { name: 'Two' }).focus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute('aria-selected', 'true');
  });

  it('links tab aria-controls to the tabpanel id', () => {
    render(<Tabs items={items} id="t" />);
    const tab = screen.getByRole('tab', { name: 'One' });
    const panelId = tab.getAttribute('aria-controls');
    expect(screen.getByRole('tabpanel').id).toBe(panelId);
  });

  it('respects controlled activeId', async () => {
    const onChange = vi.fn();
    render(<Tabs items={items} activeId="one" onChange={onChange} />);
    await userEvent.click(screen.getByRole('tab', { name: 'Two' }));
    // controlled — active tab should not change without external state update
    expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute('aria-selected', 'true');
    expect(onChange).toHaveBeenCalledWith('two');
  });
});
