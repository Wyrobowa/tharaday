import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Accordion } from './Accordion.tsx';

const items = [
  { id: 'a', title: 'First', content: 'Content A' },
  { id: 'b', title: 'Second', content: 'Content B' },
  { id: 'c', title: 'Third', content: 'Content C', isDisabled: true },
];

describe('Accordion', () => {
  it('renders all item headers', () => {
    render(<Accordion items={items} />);
    expect(screen.getByRole('button', { name: 'First' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Second' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Third' })).toBeInTheDocument();
  });

  it('collapses all items by default', () => {
    render(<Accordion items={items} />);
    expect(screen.getByRole('button', { name: 'First' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('expands defaultExpanded items on mount', () => {
    render(<Accordion items={items} defaultExpanded={['a']} />);
    expect(screen.getByRole('button', { name: 'First' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: 'Second' })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });

  it('expands an item on click', async () => {
    render(<Accordion items={items} />);
    await userEvent.click(screen.getByRole('button', { name: 'First' }));
    expect(screen.getByRole('button', { name: 'First' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('collapses an expanded item on click', async () => {
    render(<Accordion items={items} defaultExpanded={['a']} />);
    await userEvent.click(screen.getByRole('button', { name: 'First' }));
    expect(screen.getByRole('button', { name: 'First' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes previously open item when allowMultiple is false', async () => {
    render(<Accordion items={items} />);
    await userEvent.click(screen.getByRole('button', { name: 'First' }));
    await userEvent.click(screen.getByRole('button', { name: 'Second' }));
    expect(screen.getByRole('button', { name: 'First' })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('button', { name: 'Second' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('allows multiple expanded items when allowMultiple is true', async () => {
    render(<Accordion items={items} allowMultiple />);
    await userEvent.click(screen.getByRole('button', { name: 'First' }));
    await userEvent.click(screen.getByRole('button', { name: 'Second' }));
    expect(screen.getByRole('button', { name: 'First' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: 'Second' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('does not expand a disabled item', async () => {
    render(<Accordion items={items} />);
    expect(screen.getByRole('button', { name: 'Third' })).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: 'Third' }));
    expect(screen.getByRole('button', { name: 'Third' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('sets aria-controls pointing to the content region', () => {
    render(<Accordion items={items} id="acc" />);
    const btn = screen.getByRole('button', { name: 'First' });
    const contentId = btn.getAttribute('aria-controls');
    expect(document.getElementById(contentId!)).toBeInTheDocument();
  });

  it('sets aria-labelledby on the content region pointing to the button', () => {
    render(<Accordion items={items} id="acc" />);
    const btn = screen.getByRole('button', { name: 'First' });
    const region = document.getElementById(btn.getAttribute('aria-controls')!);
    expect(region).toHaveAttribute('aria-labelledby', btn.id);
  });

  it('puts titles in headings of the given level', () => {
    render(<Accordion items={[{ id: 'a', title: 'First', content: 'One' }]} headingLevel={2} />);
    expect(screen.getByRole('heading', { level: 2, name: 'First' })).toBeInTheDocument();
  });
});
