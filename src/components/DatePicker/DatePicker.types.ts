export interface DatePickerProps {
  /** The chosen date, or `null` when there is none. You keep it in your own state. */
  value?: Date | null;
  /** Called with the new date, or `null` when it is cleared. */
  onChange?: (date: Date | null) => void;
  /** Shown when no date is chosen. */
  placeholder?: string;
  /** Turns off the field. */
  disabled?: boolean;
  /** First date that can be chosen. */
  min?: Date;
  /** Last date that can be chosen. */
  max?: Date;
  /** Used to build the ids of the field and calendar; generated when omitted. */
  id?: string;
  /** Visible label, connected to the field. */
  label?: string;
  /** Extra class for the outer element. */
  className?: string;
}
