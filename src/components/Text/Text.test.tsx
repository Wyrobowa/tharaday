import { render, screen } from '@testing-library/react';

import { Text } from './Text.tsx';

describe('Text', () => {
  it('renders children', () => {
    render(<Text>Hello</Text>);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });

  it('renders as a <p> by default (body-md variant)', () => {
    const { container } = render(<Text>Content</Text>);
    expect(container.querySelector('p')).toBeInTheDocument();
  });

  it('renders as h1 for variant="h1"', () => {
    render(<Text variant="h1">Title</Text>);
    expect(screen.getByRole('heading', { level: 1, name: 'Title' })).toBeInTheDocument();
  });

  it('renders as h2 for variant="h2"', () => {
    render(<Text variant="h2">Subtitle</Text>);
    expect(screen.getByRole('heading', { level: 2, name: 'Subtitle' })).toBeInTheDocument();
  });

  it('renders as code element for variant="code"', () => {
    const { container } = render(<Text variant="code">const x = 1</Text>);
    expect(container.querySelector('code')).toBeInTheDocument();
  });

  it('renders as a custom element via as prop', () => {
    const { container } = render(<Text as="span">Span text</Text>);
    expect(container.querySelector('span')).toBeInTheDocument();
  });

  it('applies numeric padding as inline style', () => {
    const { container } = render(<Text padding={4}>Text</Text>);
    expect((container.firstChild as HTMLElement).style.padding).toBe('var(--ds-space-4)');
  });

  it('applies string padding as inline style', () => {
    const { container } = render(<Text padding="1.5rem">Text</Text>);
    expect((container.firstChild as HTMLElement).style.padding).toBe('1.5rem');
  });

  it('applies numeric margin as inline style', () => {
    const { container } = render(<Text margin={2}>Text</Text>);
    expect((container.firstChild as HTMLElement).style.margin).toBe('var(--ds-space-2)');
  });

  it('applies noWrap class when noWrap is true', () => {
    const { container } = render(<Text noWrap>Text</Text>);
    expect(container.firstChild).toHaveClass('noWrap');
  });

  it('forwards className', () => {
    const { container } = render(<Text className="custom">Text</Text>);
    expect(container.firstChild).toHaveClass('custom');
  });
});
