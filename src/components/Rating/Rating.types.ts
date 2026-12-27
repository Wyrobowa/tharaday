export type RatingSize = 'sm' | 'md' | 'lg';

export interface RatingProps {
  /** Score when you control it. */
  value?: number;
  /** Starting score when you do not control it. */
  defaultValue?: number;
  /** Called with the new score. */
  onChange?: (value: number) => void;
  /** Number of stars. */
  max?: number;
  /** Show a score without letting it be changed; half stars are shown. */
  readOnly?: boolean;
  /** Turns off the rating. */
  disabled?: boolean;
  /** Visible label. Without one, pass aria-label. */
  label?: string;
  /** Names the rating when there is no visible `label`. */
  'aria-label'?: string;
  /** Text for each choice; defaults to "3 of 5". */
  getValueText?: (value: number, max: number) => string;
  /** Form field name. */
  name?: string;
  /** How big the stars are. */
  size?: RatingSize;
  /** Extra class for the outer element. */
  className?: string;
  /** Id of the outer element; generated when omitted. */
  id?: string;
}
