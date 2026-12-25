import '../styles/ds.css';

import { render, screen } from '@testing-library/react';
import { page, userEvent } from 'vitest/browser';

import { Accordion } from './Accordion/Accordion.tsx';
import { NavBar } from './NavBar/NavBar.tsx';
import { Pagination } from './Pagination/Pagination.tsx';
import { Popover } from './Popover/Popover.tsx';
import { Stepper } from './Stepper/Stepper.tsx';
import { Tabs } from './Tabs/Tabs.tsx';

const overflow = () => document.documentElement.scrollWidth - document.documentElement.clientWidth;

const words = ['Overview', 'Integrations', 'Notifications', 'Permissions', 'Billing'];
const tabs = words.map((word) => ({ id: word, label: word, content: word }));

// 320px is what a 1280px wide window becomes at 400% zoom (WCAG 1.4.10).
describe('at 320px wide', () => {
  beforeEach(() => page.viewport(320, 640));
  afterEach(() => page.viewport(1024, 768));

  it.each([
    ['NavBar', <NavBar items={words.map((word) => ({ id: word, label: word }))} />],
    ['Pagination', <Pagination count={20} defaultPage={10} />],
    ['Stepper', <Stepper steps={words.map((word) => ({ id: word, label: word }))} />],
    ['Tabs', <Tabs items={tabs} />],
  ])('%s fits', (_, component) => {
    render(component);
    expect(overflow()).toBeLessThanOrEqual(0);
  });

  it('moves a Popover back onto the page', async () => {
    render(
      <div style={{ paddingLeft: '12rem' }}>
        <Popover trigger={<button type="button">Open</button>}>Details</Popover>
      </div>
    );
    await userEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('dialog').getBoundingClientRect().right).toBeLessThanOrEqual(320);
    expect(overflow()).toBeLessThanOrEqual(0);
  });
});

it('gives each Accordion size its own height', () => {
  const height = (size: 'sm' | 'md' | 'lg') => {
    const { unmount } = render(
      <Accordion items={[{ id: 'a', title: 'First', content: 'One' }]} size={size} />
    );
    const result = screen.getByRole('button').offsetHeight;
    unmount();

    return result;
  };
  expect(height('sm')).toBeLessThan(height('md'));
  expect(height('md')).toBeLessThan(height('lg'));
});

it('shows a focus ring on the selected pill tab', async () => {
  render(<Tabs items={tabs} variant="pill" />);
  const tab = screen.getByRole('tab', { selected: true });
  const before = getComputedStyle(tab).boxShadow;
  await userEvent.tab();
  expect(tab).toHaveFocus();
  expect(getComputedStyle(tab).boxShadow).not.toBe(before);
});
