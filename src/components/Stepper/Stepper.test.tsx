import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Stepper } from './Stepper.tsx';

const steps = [
  { id: 'account', label: 'Account' },
  { id: 'profile', label: 'Profile' },
  { id: 'review', label: 'Review' },
];

describe('Stepper', () => {
  it('renders an ordered list', () => {
    render(<Stepper steps={steps} currentStep="account" />);
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  it('renders all step labels', () => {
    render(<Stepper steps={steps} currentStep="account" />);
    expect(screen.getByText('Account')).toBeInTheDocument();
    expect(screen.getByText('Profile')).toBeInTheDocument();
    expect(screen.getByText('Review')).toBeInTheDocument();
  });

  it('uses "Progress" as default aria-label', () => {
    render(<Stepper steps={steps} currentStep="account" />);
    expect(screen.getByRole('list')).toHaveAttribute('aria-label', 'Progress');
  });

  it('uses custom ariaLabel when provided', () => {
    render(<Stepper steps={steps} currentStep="account" ariaLabel="Checkout steps" />);
    expect(screen.getByRole('list')).toHaveAttribute('aria-label', 'Checkout steps');
  });

  it('does not render interactive buttons without onStepClick', () => {
    render(<Stepper steps={steps} currentStep="account" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('renders interactive buttons when onStepClick is provided', () => {
    render(<Stepper steps={steps} currentStep="account" onStepClick={vi.fn()} />);
    expect(screen.getAllByRole('button')).toHaveLength(steps.length);
  });

  it('calls onStepClick with the step when clicked', async () => {
    const onStepClick = vi.fn();
    render(<Stepper steps={steps} currentStep="account" onStepClick={onStepClick} />);
    await userEvent.click(screen.getByRole('button', { name: /Profile/i }));
    expect(onStepClick).toHaveBeenCalledWith(steps[1], 1);
  });

  it('says in words which steps are completed or failed', () => {
    render(
      <Stepper
        steps={[
          { id: 'a', label: 'Cart' },
          { id: 'b', label: 'Payment', status: 'error' },
        ]}
        currentStep={1}
        onStepClick={vi.fn()}
      />
    );
    expect(screen.getByRole('button', { name: 'Cart (completed)' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Payment (error)' })).toBeInTheDocument();
  });
});
