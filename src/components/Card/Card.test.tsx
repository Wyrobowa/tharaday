import { render, screen } from '@testing-library/react';

import { Card, CardContent, CardFooter, CardHeader } from './Card.tsx';

describe('Card', () => {
  it('renders children', () => {
    render(<Card>Content</Card>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('forwards className', () => {
    const { container } = render(<Card className="custom">Content</Card>);
    expect(container.firstChild).toHaveClass('custom');
  });

  it('is bordered by default', () => {
    const { container } = render(<Card>Content</Card>);
    expect(container.firstChild).toHaveClass('bordered');
  });

  it('is not bordered when bordered={false}', () => {
    const { container } = render(<Card bordered={false}>Content</Card>);
    expect(container.firstChild).not.toHaveClass('bordered');
  });

  it('applies md padding by default', () => {
    const { container } = render(<Card>Content</Card>);
    expect(container.firstChild).toHaveClass('pMd');
  });

  it('applies sm padding', () => {
    const { container } = render(<Card padding="sm">Content</Card>);
    expect(container.firstChild).toHaveClass('pSm');
  });

  it('applies no padding', () => {
    const { container } = render(<Card padding="none">Content</Card>);
    expect(container.firstChild).toHaveClass('pNone');
  });

  it('applies sm shadow by default', () => {
    const { container } = render(<Card>Content</Card>);
    expect(container.firstChild).toHaveClass('shadowSm');
  });

  it('applies no shadow', () => {
    const { container } = render(<Card shadow="none">Content</Card>);
    expect(container.firstChild).toHaveClass('shadowNone');
  });
});

describe('CardHeader', () => {
  it('renders title', () => {
    render(<CardHeader title="My Card" />);
    expect(screen.getByText('My Card')).toBeInTheDocument();
  });

  it('renders subtitle', () => {
    render(<CardHeader subtitle="Sub text" />);
    expect(screen.getByText('Sub text')).toBeInTheDocument();
  });

  it('renders children alongside title', () => {
    render(
      <CardHeader title="Title">
        <span>Extra</span>
      </CardHeader>
    );
    expect(screen.getByText('Extra')).toBeInTheDocument();
  });
});

describe('CardContent', () => {
  it('renders children', () => {
    render(<CardContent>Body</CardContent>);
    expect(screen.getByText('Body')).toBeInTheDocument();
  });
});

describe('CardFooter', () => {
  it('renders children', () => {
    render(<CardFooter>Footer</CardFooter>);
    expect(screen.getByText('Footer')).toBeInTheDocument();
  });
});
