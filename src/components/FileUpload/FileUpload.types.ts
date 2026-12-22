export type FileRejectionReason = 'type' | 'size' | 'count';

export interface FileRejection {
  file: File;
  reason: FileRejectionReason;
}

export interface FileUploadProps {
  label: string;
  helperText?: string;
  /** Like the input's `accept`: extensions (`.pdf`) and MIME types (`image/*`). */
  accept?: string;
  multiple?: boolean;
  /** Largest file in bytes. */
  maxSize?: number;
  /** Most files in total (with `multiple`). */
  maxFiles?: number;
  /** Controlled list of chosen files. */
  files?: File[];
  defaultFiles?: File[];
  onChange?: (files: File[]) => void;
  /** Files that were not added, with why. They are also listed under the field. */
  onReject?: (rejections: FileRejection[]) => void;
  /** Shows the field as invalid, e.g. a required upload that is missing. */
  error?: boolean;
  disabled?: boolean;
  /** Form field name for the native input. */
  name?: string;
  className?: string;
  id?: string;
}
