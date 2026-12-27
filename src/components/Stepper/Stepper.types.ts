import type { HTMLAttributes } from 'react';

import type { StepOptions } from './Step.types.ts';

export type StepperOrientation = 'horizontal' | 'vertical';
export type StepperSize = 'sm' | 'md' | 'lg';

export interface StepperProps extends HTMLAttributes<HTMLOListElement> {
  /** Extra class for the outer element. */
  className?: string;
  /** The steps, in order. */
  steps: StepOptions[];
  /** The step the person is on: its position, counted from 0, or its id. Earlier steps show as completed. */
  currentStep?: number | string;
  /** Side by side or stacked. */
  orientation?: StepperOrientation;
  /** How big the markers and text are. */
  size?: StepperSize;
  /** Called with the chosen step. Setting it turns the steps into buttons. */
  onStepClick?: (step: StepOptions, index: number) => void;
  /** Names the list for screen readers. */
  ariaLabel?: string;
  /** Id of the outer element; generated when omitted. */
  id?: string;
}
