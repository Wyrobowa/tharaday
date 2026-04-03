import { render, screen } from '@testing-library/react';

import { Box } from './Box.tsx';

describe('Box', () => {
  it('renders children', () => {
    render(<Box>Hello</Box>);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });

  it('renders as a div by default', () => {
    const { container } = render(<Box>Content</Box>);
    expect(container.firstChild?.nodeName).toBe('DIV');
  });

  it('renders as a custom element via as prop', () => {
    const { container } = render(<Box as="section">Content</Box>);
    expect(container.firstChild?.nodeName).toBe('SECTION');
  });

  it('renders as a semantic element', () => {
    render(<Box as="main">Main content</Box>);
    expect(screen.getByRole('main')).toBeInTheDocument();
  });

  it('forwards className', () => {
    const { container } = render(<Box className="custom">Content</Box>);
    expect(container.firstChild).toHaveClass('custom');
  });

  it('forwards arbitrary HTML attributes', () => {
    const { container } = render(<Box data-testid="box">Content</Box>);
    expect(container.firstChild).toHaveAttribute('data-testid', 'box');
  });

  it('applies fullWidth style', () => {
    const { container } = render(<Box fullWidth>Content</Box>);
    expect(container.firstChild).toHaveClass('fullWidth');
  });

  it('applies numeric padding as inline style', () => {
    const { container } = render(<Box padding={4}>Content</Box>);
    expect((container.firstChild as HTMLElement).style.padding).toBe('var(--ds-space-4)');
  });

  it('applies numeric margin as inline style', () => {
    const { container } = render(<Box margin={2}>Content</Box>);
    expect((container.firstChild as HTMLElement).style.margin).toBe('var(--ds-space-2)');
  });

  it('applies string padding as inline style', () => {
    const { container } = render(<Box padding="1rem">Content</Box>);
    expect((container.firstChild as HTMLElement).style.padding).toBe('1rem');
  });

  it('applies display class', () => {
    const { container } = render(<Box display="flex">Content</Box>);
    expect(container.firstChild).toHaveClass('display-flex');
  });

  it('applies flexDirection class', () => {
    const { container } = render(
      <Box display="flex" flexDirection="column">
        Content
      </Box>
    );
    expect(container.firstChild).toHaveClass('flexDirection-column');
  });

  it('applies backgroundColor class', () => {
    const { container } = render(<Box backgroundColor="subtle">Content</Box>);
    expect(container.firstChild).toHaveClass('bg-subtle');
  });

  it('applies borderRadius class', () => {
    const { container } = render(<Box borderRadius="md">Content</Box>);
    expect(container.firstChild).toHaveClass('borderRadius-md');
  });

  it('applies width as inline style', () => {
    const { container } = render(<Box width="200px">Content</Box>);
    expect((container.firstChild as HTMLElement).style.width).toBe('200px');
  });
});
