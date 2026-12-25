import classnames from 'classnames';

import { useComponentId } from '../../hooks/useComponentId.ts';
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
  id,
  ...props
}: StepperProps) => {
  const componentId = useComponentId('stepper', id);
  const currentIndex = resolveCurrentIndex(currentStep, steps);
  const listLabel = ariaLabel ?? 'Progress';

  return (
    // Safari drops the list role from lists without bullets.
    <ol
      role="list"
      id={componentId}
      className={classnames(styles.root, styles[orientation], styles[size], className)}
      aria-label={listLabel}
      data-orientation={orientation}
      {...props}
    >
      {steps.map((step, index) => (
        <Step
          key={step.id}
          id={`${componentId}-step-${step.id}`}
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
