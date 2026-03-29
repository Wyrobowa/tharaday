import { render, screen } from '@testing-library/react';

import { List } from './List.tsx';

describe('List', () => {
  it('renders an unordered list by default', () => {
    render(
      <List>
        <List.Item>Item</List.Item>
      </List>
    );
    expect(screen.getByRole('list')).toBeInTheDocument();
    // ul doesn't have a specific role query distinguishing ul/ol, check tagName
    expect(screen.getByRole('list').tagName).toBe('UL');
  });

  it('renders an ordered list when variant is "ordered"', () => {
    render(
      <List variant="ordered">
        <List.Item>Item</List.Item>
      </List>
    );
    expect(screen.getByRole('list').tagName).toBe('OL');
  });

  it('renders children', () => {
    render(
      <List>
        <List.Item>Alpha</List.Item>
        <List.Item>Beta</List.Item>
      </List>
    );
    expect(screen.getByText('Alpha')).toBeInTheDocument();
    expect(screen.getByText('Beta')).toBeInTheDocument();
  });

  it('renders list items', () => {
    render(
      <List>
        <List.Item>One</List.Item>
        <List.Item>Two</List.Item>
      </List>
    );
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });
});
