import { render, screen, within } from '@testing-library/react';

import { Timeline } from './Timeline.tsx';

const items = [
  { id: 'placed', title: 'Order placed', time: '9 March', dateTime: '2026-03-09' },
  {
    id: 'shipped',
    title: 'Shipped',
    description: 'Left the warehouse in Gdańsk.',
    time: '10 March',
    dateTime: '2026-03-10',
    intent: 'info' as const,
  },
  { id: 'delivered', title: 'Delivered', intent: 'success' as const },
];

describe('Timeline', () => {
  it('is a named ordered list of events', () => {
    render(<Timeline items={items} aria-label="Order history" />);
    const list = screen.getByRole('list', { name: 'Order history' });
    expect(list.tagName).toBe('OL');
    expect(within(list).getAllByRole('listitem')).toHaveLength(3);
  });

  it('keeps the order given', () => {
    render(<Timeline items={items} aria-label="Order history" />);
    const titles = screen.getAllByRole('listitem').map((item) => item.textContent);
    expect(titles[0]).toContain('Order placed');
    expect(titles[2]).toContain('Delivered');
  });

  it('marks up times with a machine-readable dateTime', () => {
    render(<Timeline items={items} />);
    const time = screen.getByText('10 March');
    expect(time.tagName).toBe('TIME');
    expect(time).toHaveAttribute('dateTime', '2026-03-10');
  });

  it('shows the description', () => {
    render(<Timeline items={items} />);
    expect(screen.getByText('Left the warehouse in Gdańsk.')).toBeInTheDocument();
  });

  it('exposes the intent for styling', () => {
    render(<Timeline items={items} />);
    const [placed, shipped] = screen.getAllByRole('listitem');
    expect(placed).toHaveAttribute('data-intent', 'neutral');
    expect(shipped).toHaveAttribute('data-intent', 'info');
  });

  it('keeps markers and icons out of the accessible text', () => {
    render(
      <Timeline
        items={[{ id: 'a', title: 'Signed in', icon: <span>🔑</span> }]}
        aria-label="Activity"
      />
    );
    expect(screen.getByRole('listitem')).toHaveAccessibleName('');
    expect(screen.getByText('🔑').closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it('adds nothing to the tab order', () => {
    render(<Timeline items={items} />);
    expect(screen.queryAllByRole('button')).toHaveLength(0);
    expect(screen.queryAllByRole('link')).toHaveLength(0);
  });
});
