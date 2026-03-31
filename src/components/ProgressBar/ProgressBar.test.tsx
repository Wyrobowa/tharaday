import { render, screen } from '@testing-library/react';

import { ProgressBar } from './ProgressBar.tsx';

describe('ProgressBar', () => {
  it('renders a progressbar', () => {
    render(<ProgressBar value={50} />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('sets aria-valuenow to the current value', () => {
    render(<ProgressBar value={40} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '40');
  });

  it('sets aria-valuemin to 0', () => {
    render(<ProgressBar value={50} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuemin', '0');
  });

  it('sets aria-valuemax to the max prop', () => {
    render(<ProgressBar value={5} max={10} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuemax', '10');
  });

  it('clamps value to max', () => {
    render(<ProgressBar value={150} max={100} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
  });

  it('clamps value to 0', () => {
    render(<ProgressBar value={-10} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
  });

  it('renders label text', () => {
    render(<ProgressBar value={50} label="Uploading" />);
    expect(screen.getByText('Uploading')).toBeInTheDocument();
  });

  it('renders percentage text when showLabel is true', () => {
    render(<ProgressBar value={75} showLabel />);
    expect(screen.getByText('75%')).toBeInTheDocument();
  });

  it('uses aria-label="Progress" when no label is provided', () => {
    render(<ProgressBar value={50} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-label', 'Progress');
  });

  it('renders with neutral intent without error', () => {
    render(<ProgressBar value={50} intent="neutral" />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('uses aria-labelledby pointing to the label when label is provided', () => {
    render(<ProgressBar value={50} label="Loading" />);
    const pb = screen.getByRole('progressbar');
    const labelId = pb.getAttribute('aria-labelledby');
    expect(labelId).toBeTruthy();
    expect(document.getElementById(labelId!)).toHaveTextContent('Loading');
  });
});
