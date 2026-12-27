export type StepperStatus = 'completed' | 'current' | 'upcoming' | 'error';

export interface StepOptions {
  /** Identifies the step, e.g. for `currentStep`. */
  id: string;
  /** Name of the step. */
  label: string;
  /** Smaller text under the name. */
  description?: string;
  /** Overrides the status worked out from `currentStep`. */
  status?: StepperStatus;
  /** Dims the step and stops it from being clicked. */
  disabled?: boolean;
}

export interface StepProps {
  className?: string;
  step: StepOptions;
  index: number;
  status: StepperStatus;
  isInteractive: boolean;
  onStepClick?: (step: StepOptions, index: number) => void;
  isLast: boolean;
  id?: string;
}
