import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Tree } from './Tree.tsx';

const objectData = { name: 'Alice', age: 30, address: { city: 'Warsaw', zip: '00-001' } };

describe('Tree', () => {
  it('renders a tree widget', () => {
    render(<Tree data={objectData} />);
    expect(screen.getByRole('tree')).toBeInTheDocument();
  });

  it('renders top-level keys as treeitems', () => {
    render(<Tree data={objectData} />);
    const items = screen.getAllByRole('treeitem');
    const labels = items.map((el) => el.textContent);
    expect(labels.some((t) => t?.includes('name'))).toBe(true);
    expect(labels.some((t) => t?.includes('age'))).toBe(true);
  });

  it('renders leaf values inline', () => {
    render(<Tree data={{ score: 42 }} />);
    expect(screen.getByText('42')).toBeInTheDocument();
  });

  it('collapses nested objects by default', () => {
    render(<Tree data={objectData} />);
    expect(screen.queryByText('Warsaw')).not.toBeInTheDocument();
  });

  it('expands a branch on click', async () => {
    render(<Tree data={objectData} />);
    const addressItem = screen
      .getAllByRole('treeitem')
      .find((el) => el.textContent?.includes('address'))!;
    await userEvent.click(addressItem);
    expect(screen.getByText('Warsaw')).toBeInTheDocument();
  });

  it('collapses an expanded branch on click', async () => {
    render(<Tree data={objectData} defaultExpanded />);
    const addressItem = screen
      .getAllByRole('treeitem')
      .find((el) => el.textContent?.includes('address'))!;
    await userEvent.click(addressItem);
    expect(screen.queryByText('Warsaw')).not.toBeInTheDocument();
  });

  it('sets aria-expanded on branch items', () => {
    render(<Tree data={objectData} />);
    const addressItem = screen
      .getAllByRole('treeitem')
      .find((el) => el.textContent?.includes('address'))!;
    expect(addressItem).toHaveAttribute('aria-expanded', 'false');
  });

  it('sets correct aria-level on top-level items', () => {
    render(<Tree data={objectData} />);
    const items = screen.getAllByRole('treeitem');
    items.forEach((item) => expect(item).toHaveAttribute('aria-level', '1'));
  });

  it('expands all branches when defaultExpanded is true', () => {
    render(<Tree data={objectData} defaultExpanded />);
    expect(screen.getByText('Warsaw')).toBeInTheDocument();
  });

  it('navigates down with ArrowDown', async () => {
    render(<Tree data={objectData} />);
    const items = screen.getAllByRole('treeitem');
    items[0].focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(document.activeElement).toBe(items[1]);
  });

  it('navigates up with ArrowUp', async () => {
    render(<Tree data={objectData} />);
    const items = screen.getAllByRole('treeitem');
    items[1].tabIndex = 0;
    items[1].focus();
    await userEvent.keyboard('{ArrowUp}');
    expect(document.activeElement).toBe(items[0]);
  });

  it('expands a branch with ArrowRight', async () => {
    render(<Tree data={objectData} />);
    const addressItem = screen
      .getAllByRole('treeitem')
      .find((el) => el.textContent?.includes('address'))!;
    addressItem.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(addressItem).toHaveAttribute('aria-expanded', 'true');
  });

  it('collapses a branch with ArrowLeft', async () => {
    render(<Tree data={objectData} defaultExpanded />);
    const addressItem = screen
      .getAllByRole('treeitem')
      .find((el) => el.textContent?.startsWith('address'))!;
    addressItem.focus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(addressItem).toHaveAttribute('aria-expanded', 'false');
  });

  it('renders array data with indexed items', () => {
    render(<Tree data={['x', 'y', 'z']} />);
    expect(screen.getByText('x')).toBeInTheDocument();
    expect(screen.getByText('y')).toBeInTheDocument();
  });

  it('renders null value', () => {
    render(<Tree data={{ val: null }} />);
    expect(screen.getByText('null')).toBeInTheDocument();
  });

  it('moves focus to first item with Home key', async () => {
    render(<Tree data={objectData} />);
    const items = screen.getAllByRole('treeitem');
    items[2].tabIndex = 0;
    items[2].focus();
    await userEvent.keyboard('{Home}');
    expect(document.activeElement).toBe(items[0]);
  });

  it('moves focus to last item with End key', async () => {
    render(<Tree data={objectData} />);
    const items = screen.getAllByRole('treeitem');
    items[0].focus();
    await userEvent.keyboard('{End}');
    expect(document.activeElement).toBe(items[items.length - 1]);
  });

  it('sets aria-setsize and aria-posinset on top-level items', () => {
    render(<Tree data={objectData} />);
    const items = screen.getAllByRole('treeitem');
    const topLevel = items.filter((el) => el.getAttribute('aria-level') === '1');
    topLevel.forEach((item, i) => {
      expect(item).toHaveAttribute('aria-setsize', String(topLevel.length));
      expect(item).toHaveAttribute('aria-posinset', String(i + 1));
    });
  });

  it('sets aria-level="2" on nested items when expanded', async () => {
    render(<Tree data={objectData} />);
    const addressItem = screen
      .getAllByRole('treeitem')
      .find((el) => el.textContent?.includes('address'))!;
    await userEvent.click(addressItem);
    const nested = screen
      .getAllByRole('treeitem')
      .filter((el) => el.getAttribute('aria-level') === '2');
    expect(nested.length).toBeGreaterThan(0);
  });

  it('names array items that hold other values by position', () => {
    render(<Tree data={[{ id: 1 }, { id: 2 }]} />);
    expect(screen.getByRole('treeitem', { name: 'Item 2' })).toBeInTheDocument();
  });

  it('renders a single value as an item', () => {
    render(<Tree data="Hello" />);
    expect(screen.getByRole('treeitem', { name: 'Hello' })).toBeInTheDocument();
  });
});
