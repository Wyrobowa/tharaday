export type FileRejectionReason = 'type' | 'size' | 'count';

export interface FileRejection {
  /** The file that was not added. */
  file: File;
  /** Why: wrong type, too big, or too many files. */
  reason: FileRejectionReason;
}

export interface FileUploadProps {
  /** Visible label, connected to the field. */
  label: string;
  /** Hint or error message under the field, also read by screen readers. */
  helperText?: string;
  /** Like the input's `accept`: extensions (`.pdf`) and MIME types (`image/*`). */
  accept?: string;
  /** Lets several files be chosen. */
  multiple?: boolean;
  /** Largest file in bytes. */
  maxSize?: number;
  /** Most files in total (with `multiple`). */
  maxFiles?: number;
  /** Controlled list of chosen files. */
  files?: File[];
  /** Starting files when you do not control the list. */
  defaultFiles?: File[];
  /** Called with all the chosen files. */
  onChange?: (files: File[]) => void;
  /** Files that were not added, with why. They are also listed under the field. */
  onReject?: (rejections: FileRejection[]) => void;
  /** Shows the field as invalid, e.g. a required upload that is missing. */
  error?: boolean;
  /** Turns off the field. */
  disabled?: boolean;
  /** Form field name for the native input. */
  name?: string;
  /** Extra class for the outer element. */
  className?: string;
  /** Id of the field, used to connect the label; generated when omitted. */
  id?: string;
}
