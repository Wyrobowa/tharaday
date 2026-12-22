import { render, screen } from '@testing-library/react';

import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from './Table.tsx';

const BasicTable = () => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Name</TableHead>
        <TableHead>Age</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell>Alice</TableCell>
        <TableCell>30</TableCell>
      </TableRow>
    </TableBody>
  </Table>
);

describe('Table', () => {
  it('renders a table', () => {
    render(<BasicTable />);
    expect(screen.getByRole('table')).toBeInTheDocument();
  });

  it('renders column headers', () => {
    render(<BasicTable />);
    expect(screen.getByRole('columnheader', { name: 'Name' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Age' })).toBeInTheDocument();
  });

  it('renders cell content', () => {
    render(<BasicTable />);
    expect(screen.getByRole('cell', { name: 'Alice' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: '30' })).toBeInTheDocument();
  });

  it('sets aria-busy when isLoading', () => {
    render(
      <Table isLoading>
        <TableBody>
          <TableRow>
            <TableCell>Data</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
    expect(screen.getByRole('table')).toHaveAttribute('aria-busy', 'true');
  });

  it('does not set aria-busy when not loading', () => {
    render(<BasicTable />);
    expect(screen.getByRole('table')).not.toHaveAttribute('aria-busy');
  });

  it('renders a caption when provided', () => {
    render(
      <Table caption="User list">
        <TableBody>
          <TableRow>
            <TableCell>Alice</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
    expect(screen.getByText('User list')).toBeInTheDocument();
  });

  it('does not render a caption element when caption is omitted', () => {
    render(<BasicTable />);
    expect(document.querySelector('caption')).not.toBeInTheDocument();
  });

  it('renders a footer', () => {
    render(
      <Table>
        <TableFooter>
          <TableRow>
            <TableCell>Total</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    );
    expect(screen.getByRole('cell', { name: 'Total' })).toBeInTheDocument();
  });

  describe('loading', () => {
    const LoadingTable = ({
      rows = [] as string[],
      ...props
    }: { rows?: string[] } & React.ComponentProps<typeof Table>) => (
      <Table caption="Users" {...props}>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((name) => (
            <TableRow key={name}>
              <TableCell>{name}</TableCell>
              <TableCell>{name}@example.com</TableCell>
              <TableCell>Admin</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );

    const skeletonRows = (container: HTMLElement) =>
      container.querySelectorAll('tbody tr[data-state="skeleton"]');

    it('shows skeleton rows matching the header when the body is empty', () => {
      const { container } = render(<LoadingTable isLoading />);
      const rows = skeletonRows(container);
      expect(rows).toHaveLength(5);
      expect(rows[0].querySelectorAll('td')).toHaveLength(3);
    });

    it('hides skeleton rows from screen readers and announces loading', () => {
      render(<LoadingTable isLoading loadingLabel="Loading users" />);
      expect(screen.getByRole('status')).toHaveTextContent('Loading users');
      // Only the header row is exposed.
      expect(screen.getAllByRole('row')).toHaveLength(1);
    });

    it('follows loadingRows and loadingColumns', () => {
      const { container } = render(<LoadingTable isLoading loadingRows={2} loadingColumns={4} />);
      const rows = skeletonRows(container);
      expect(rows).toHaveLength(2);
      expect(rows[0].querySelectorAll('td')).toHaveLength(4);
    });

    it('keeps existing rows while refreshing', () => {
      const { container } = render(<LoadingTable isLoading rows={['Alice']} />);
      expect(skeletonRows(container)).toHaveLength(0);
      expect(screen.getByRole('cell', { name: 'Alice' })).toBeInTheDocument();
      expect(screen.getByRole('table')).toHaveAttribute('aria-busy', 'true');
    });

    it('shows the data and clears the status once loaded', () => {
      const { container, rerender } = render(<LoadingTable isLoading />);
      rerender(<LoadingTable rows={['Alice', 'Bob']} />);
      expect(skeletonRows(container)).toHaveLength(0);
      expect(screen.getAllByRole('row')).toHaveLength(3);
      expect(screen.getByRole('status')).toBeEmptyDOMElement();
      expect(screen.getByRole('table')).not.toHaveAttribute('aria-busy');
    });

    it('shows an empty body as is when not loading', () => {
      const { container } = render(<LoadingTable />);
      expect(skeletonRows(container)).toHaveLength(0);
    });
  });
});
