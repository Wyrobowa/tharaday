import clsx from 'clsx';

import { Step } from './Step.tsx';
import styles from './Stepper.module.css';
import type { StepperProps } from './Stepper.types.ts';
import { getStepStatus, resolveCurrentIndex } from './stepper.utils.ts';

export const Stepper = ({
  steps,
  currentStep,
  orientation = 'horizontal',
  size = 'md',
  onStepClick,
  ariaLabel,
  className,
  ...props
}: StepperProps) => {
  const currentIndex = resolveCurrentIndex(currentStep, steps);
  const listLabel = ariaLabel ?? 'Progress';

  return (
    <ol
      className={clsx(styles.root, styles[orientation], styles[size], className)}
      aria-label={listLabel}
      data-orientation={orientation}
      {...props}
    >
      {steps.map((step, index) => (
        <Step
          key={step.id}
          step={step}
          index={index}
          status={getStepStatus(index, currentIndex, step.status)}
          isInteractive={Boolean(onStepClick)}
          onStepClick={onStepClick}
          isLast={index === steps.length - 1}
        />
      ))}
    </ol>
  );
};
