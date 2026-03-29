import { render, screen } from '@testing-library/react';

import { Breadcrumbs, BreadcrumbItem } from './Breadcrumbs.tsx';

describe('Breadcrumbs', () => {
  it('renders a navigation landmark with label "Breadcrumbs"', () => {
    render(
      <Breadcrumbs>
        <BreadcrumbItem href="/home">Home</BreadcrumbItem>
      </Breadcrumbs>
    );
    expect(screen.getByRole('navigation', { name: 'Breadcrumbs' })).toBeInTheDocument();
  });

  it('renders an ordered list', () => {
    render(
      <Breadcrumbs>
        <BreadcrumbItem>Home</BreadcrumbItem>
      </Breadcrumbs>
    );
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  it('renders all items', () => {
    render(
      <Breadcrumbs>
        <BreadcrumbItem href="/home">Home</BreadcrumbItem>
        <BreadcrumbItem href="/blog">Blog</BreadcrumbItem>
        <BreadcrumbItem isCurrent>Post</BreadcrumbItem>
      </Breadcrumbs>
    );
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Blog')).toBeInTheDocument();
    expect(screen.getByText('Post')).toBeInTheDocument();
  });

  it('renders a link for items with href', () => {
    render(
      <Breadcrumbs>
        <BreadcrumbItem href="/home">Home</BreadcrumbItem>
      </Breadcrumbs>
    );
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/home');
  });

  it('renders a span (not a link) for the current item', () => {
    render(
      <Breadcrumbs>
        <BreadcrumbItem href="/page" isCurrent>
          Current
        </BreadcrumbItem>
      </Breadcrumbs>
    );
    expect(screen.queryByRole('link', { name: 'Current' })).not.toBeInTheDocument();
    expect(screen.getByText('Current')).toBeInTheDocument();
  });

  it('sets aria-current="page" on the current item', () => {
    render(
      <Breadcrumbs>
        <BreadcrumbItem isCurrent>Now</BreadcrumbItem>
      </Breadcrumbs>
    );
    expect(screen.getByText('Now')).toHaveAttribute('aria-current', 'page');
  });

  it('renders default separator between items', () => {
    render(
      <Breadcrumbs>
        <BreadcrumbItem>A</BreadcrumbItem>
        <BreadcrumbItem>B</BreadcrumbItem>
      </Breadcrumbs>
    );
    expect(screen.getByText('/')).toBeInTheDocument();
  });

  it('renders custom separator', () => {
    render(
      <Breadcrumbs separator=">">
        <BreadcrumbItem>A</BreadcrumbItem>
        <BreadcrumbItem>B</BreadcrumbItem>
      </Breadcrumbs>
    );
    expect(screen.getByText('>')).toBeInTheDocument();
  });

  it('does not render a separator after the last item', () => {
    render(
      <Breadcrumbs>
        <BreadcrumbItem>A</BreadcrumbItem>
        <BreadcrumbItem>B</BreadcrumbItem>
      </Breadcrumbs>
    );
    expect(screen.getAllByText('/')).toHaveLength(1);
  });
});
