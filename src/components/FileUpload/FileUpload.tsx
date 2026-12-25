import classnames from 'classnames';
import { type DragEvent, useEffect, useRef, useState } from 'react';

import { useComponentId } from '../../hooks/useComponentId.ts';
import { CloseIcon, FileIcon, UploadIcon } from '../../icons/icons.tsx';
import { Button } from '../Button/Button.tsx';
import styles from './FileUpload.module.css';
import type { FileRejection, FileUploadProps } from './FileUpload.types.ts';

const formatBytes = (bytes: number) => {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  const units = ['KB', 'MB', 'GB'];
  let size = bytes / 1024;
  let unit = 0;
  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024;
    unit += 1;
  }

  return `${Number(size.toFixed(1))} ${units[unit]}`;
};

const matchesAccept = (file: File, accept?: string) => {
  if (!accept) {
    return true;
  }
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();

  return accept
    .split(',')
    .map((part) => part.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) => {
      if (rule.startsWith('.')) {
        return name.endsWith(rule);
      }
      if (rule.endsWith('/*')) {
        return type.startsWith(rule.slice(0, -1));
      }

      return type === rule;
    });
};

const reasonText = (rejection: FileRejection, maxSize?: number, maxFiles?: number) => {
  const { name } = rejection.file;
  switch (rejection.reason) {
    case 'type':
      return `${name} is not an accepted file type.`;
    case 'size':
      return `${name} is larger than ${formatBytes(maxSize ?? 0)}.`;
    default:
      return `${name} was not added: up to ${maxFiles} files.`;
  }
};

export const FileUpload = ({
  label,
  helperText,
  accept,
  multiple = false,
  maxSize,
  maxFiles,
  files: controlledFiles,
  defaultFiles = [],
  onChange,
  onReject,
  error = false,
  disabled = false,
  name,
  className,
  id,
}: FileUploadProps) => {
  const componentId = useComponentId('file-upload', id);
  const labelId = `${componentId}-label`;
  const helperId = helperText ? `${componentId}-help` : undefined;
  const errorsId = `${componentId}-errors`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [internalFiles, setInternalFiles] = useState<File[]>(defaultFiles);
  const [rejections, setRejections] = useState<FileRejection[]>([]);
  const [dragging, setDragging] = useState(false);
  const files = controlledFiles ?? internalFiles;

  /** Keeps the native input holding exactly the chosen files, so forms submit them. */
  const syncInput = (list: File[]) => {
    const input = inputRef.current;
    if (!input || typeof DataTransfer === 'undefined') {
      return;
    }
    const transfer = new DataTransfer();
    list.forEach((file) => transfer.items.add(file));
    try {
      input.files = transfer.files;
    } catch {
      // Some test tools (user-event's upload) make `files` read-only; nothing to sync then.
    }
  };

  useEffect(() => {
    syncInput(files);
  }, [files]);

  const update = (next: File[]) => {
    if (controlledFiles === undefined) {
      setInternalFiles(next);
    }
    onChange?.(next);
  };

  const addFiles = (incoming: File[]) => {
    if (disabled || incoming.length === 0) {
      return;
    }
    const rejected: FileRejection[] = [];
    const accepted: File[] = [];
    const limit = multiple ? (maxFiles ?? Infinity) : 1;
    const startCount = multiple ? files.length : 0;

    (multiple ? incoming : incoming.slice(0, 1)).forEach((file) => {
      if (!matchesAccept(file, accept)) {
        rejected.push({ file, reason: 'type' });
      } else if (maxSize !== undefined && file.size > maxSize) {
        rejected.push({ file, reason: 'size' });
      } else if (startCount + accepted.length >= limit) {
        rejected.push({ file, reason: 'count' });
      } else {
        accepted.push(file);
      }
    });

    setRejections(rejected);
    if (rejected.length > 0) {
      onReject?.(rejected);
    }
    if (accepted.length > 0) {
      update(multiple ? [...files, ...accepted] : accepted);
    } else {
      syncInput(files); // drop what the picker put in the input
    }
  };

  const remove = (index: number) => {
    update(files.filter((_, position) => position !== index));
    setRejections([]);
    // The removed button is gone; keep focus somewhere sensible.
    document.getElementById(`${componentId}-button`)?.focus();
  };

  const onDrag = (event: DragEvent<HTMLDivElement>, isOver: boolean) => {
    event.preventDefault();
    if (!disabled) {
      setDragging(isOver);
    }
  };

  const describedBy =
    [helperId, rejections.length > 0 ? errorsId : undefined].filter(Boolean).join(' ') || undefined;

  return (
    <div className={classnames(styles.wrapper, className)}>
      <span id={labelId} className={styles.label}>
        {label}
      </span>
      <div
        className={classnames(
          styles.dropzone,
          (error || rejections.length > 0) && styles.error,
          disabled && styles.disabled
        )}
        data-state={dragging ? 'dragging' : 'idle'}
        onDragEnter={(event) => onDrag(event, true)}
        onDragOver={(event) => onDrag(event, true)}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            onDrag(event, false);
          }
        }}
        onDrop={(event) => {
          onDrag(event, false);
          addFiles(Array.from(event.dataTransfer.files));
        }}
      >
        <UploadIcon size={24} className={styles.icon} />
        <span className={styles.prompt}>
          {multiple ? 'Drop files here or' : 'Drop a file here or'}
        </span>
        <Button
          variant="outline"
          size="sm"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          aria-describedby={describedBy}
          // Read as "Choose files, Attachments": what it does and for which field.
          aria-labelledby={`${componentId}-button ${labelId}`}
          id={`${componentId}-button`}
        >
          {multiple ? 'Choose files' : 'Choose file'}
        </Button>
        <input
          ref={inputRef}
          id={componentId}
          type="file"
          className={styles.input}
          tabIndex={-1}
          aria-labelledby={labelId}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          name={name}
          onChange={(event) => {
            addFiles(Array.from(event.target.files ?? []));
          }}
        />
      </div>
      {helperText && (
        <span id={helperId} className={classnames(styles.helperText, error && styles.errorText)}>
          {helperText}
        </span>
      )}
      <div id={errorsId} role="alert" className={styles.rejections}>
        {rejections.map((rejection) => (
          <span key={`${rejection.file.name}-${rejection.reason}`}>
            {reasonText(rejection, maxSize, maxFiles)}
          </span>
        ))}
      </div>
      <span role="status" className={styles.visuallyHidden}>
        {files.length > 0 && `Chosen: ${files.map((file) => file.name).join(', ')}`}
      </span>
      {files.length > 0 && (
        <ul role="list" className={styles.files} aria-label={`${label}: chosen files`}>
          {files.map((file, index) => (
            <li key={`${file.name}-${file.size}-${index}`} className={styles.file}>
              <FileIcon size={16} className={styles.fileIcon} />
              <span className={styles.fileName}>{file.name}</span>
              <span className={styles.fileSize}>{formatBytes(file.size)}</span>
              <Button
                variant="subtle"
                size="xs"
                disabled={disabled}
                aria-label={`Remove ${file.name}`}
                icon={<CloseIcon size={10} />}
                onClick={() => remove(index)}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
