import classnames from 'classnames';
import type { ReactNode } from 'react';

import styles from './icons.module.css';
import type { IconProps } from './icons.types.ts';

const createIcon = (displayName: string, paths: ReactNode, filled = false) => {
  const Icon = ({ size = '1em', title, strokeWidth = 1.5, className, ...props }: IconProps) => {
    const labelled = Boolean(title);

    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill={filled ? 'currentColor' : 'none'}
        stroke={filled ? 'none' : 'currentColor'}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        role={labelled ? 'img' : undefined}
        aria-label={title}
        aria-hidden={labelled ? undefined : true}
        focusable="false"
        className={classnames(styles.root, className)}
        {...props}
      >
        {paths}
      </svg>
    );
  };
  Icon.displayName = displayName;

  return Icon;
};

export const CloseIcon = createIcon('CloseIcon', <path d="M2.4 2.4L21.6 21.6M21.6 2.4L2.4 21.6" />);
export const ChevronDownIcon = createIcon('ChevronDownIcon', <path d="M5 9L12 16L19 9" />);
export const ChevronUpIcon = createIcon('ChevronUpIcon', <path d="M5 15L12 8L19 15" />);
export const ChevronLeftIcon = createIcon(
  'ChevronLeftIcon',
  <path d="M15.6 4.8L8.4 12L15.6 19.2" />
);
export const ChevronRightIcon = createIcon(
  'ChevronRightIcon',
  <path d="M8.4 4.8L15.6 12L8.4 19.2" />
);
export const CheckIcon = createIcon('CheckIcon', <path d="M20 6L9 17L4 12" />);
export const PlusIcon = createIcon('PlusIcon', <path d="M12 5V19M5 12H19" />);
export const MinusIcon = createIcon('MinusIcon', <path d="M5 12H19" />);
export const SearchIcon = createIcon(
  'SearchIcon',
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20L16.2 16.2" />
  </>
);
export const EyeIcon = createIcon(
  'EyeIcon',
  <>
    <path d="M2 12C2 12 5.6 5 12 5C18.4 5 22 12 22 12C22 12 18.4 19 12 19C5.6 19 2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </>
);
export const EyeOffIcon = createIcon(
  'EyeOffIcon',
  <>
    <path d="M10.6 5.1C11 5 11.5 5 12 5C18.4 5 22 12 22 12C21.4 13.1 20.7 14.1 19.9 15M6.6 6.6C3.7 8.4 2 12 2 12C2 12 5.6 19 12 19C13.9 19 15.6 18.4 17 17.5" />
    <path d="M9.9 9.9C9.3 10.4 9 11.2 9 12C9 13.7 10.3 15 12 15C12.8 15 13.6 14.7 14.1 14.1" />
    <path d="M3 3L21 21" />
  </>
);
export const CalendarIcon = createIcon(
  'CalendarIcon',
  <>
    <rect x="1.7" y="3.4" width="20.6" height="18.9" rx="2.6" />
    <path d="M1.7 9.4H22.3M7.7 1.7V6M16.3 1.7V6" />
  </>
);
export const ClockIcon = createIcon(
  'ClockIcon',
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7V12L15 14" />
  </>
);
export const UploadIcon = createIcon(
  'UploadIcon',
  <path d="M12 15V4M7 9L12 4L17 9M4 15V19C4 19.6 4.4 20 5 20H19C19.6 20 20 19.6 20 19V15" />
);
export const FileIcon = createIcon(
  'FileIcon',
  <path d="M14 3H6C5.4 3 5 3.4 5 4V20C5 20.6 5.4 21 6 21H18C18.6 21 19 20.6 19 20V8L14 3ZM14 3V8H19" />
);
export const ExternalLinkIcon = createIcon(
  'ExternalLinkIcon',
  <path d="M14 4H20V10M20 4L11 13M18 14V19C18 19.6 17.6 20 17 20H5C4.4 20 4 19.6 4 19V7C4 6.4 4.4 6 5 6H10" />
);
export const MenuIcon = createIcon('MenuIcon', <path d="M4 6H20M4 12H20M4 18H20" />);
export const MoreHorizontalIcon = createIcon(
  'MoreHorizontalIcon',
  <>
    <circle cx="5" cy="12" r="1.8" />
    <circle cx="12" cy="12" r="1.8" />
    <circle cx="19" cy="12" r="1.8" />
  </>,
  true
);
export const StarIcon = createIcon(
  'StarIcon',
  <path d="M12 2.5L14.9 8.6L21.5 9.4L16.6 14L17.9 20.6L12 17.3L6.1 20.6L7.4 14L2.5 9.4L9.1 8.6L12 2.5Z" />,
  true
);
export const TrashIcon = createIcon(
  'TrashIcon',
  <path d="M4 6H20M9 6V4C9 3.4 9.4 3 10 3H14C14.6 3 15 3.4 15 4V6M6 6L7 20C7 20.6 7.4 21 8 21H16C16.6 21 17 20.6 17 20L18 6M10 10.5V16.5M14 10.5V16.5" />
);
export const EditIcon = createIcon(
  'EditIcon',
  <path d="M4 20L5 15.5L16 4.5C16.8 3.7 18.1 3.7 18.9 4.5L19.5 5.1C20.3 5.9 20.3 7.2 19.5 8L8.5 19L4 20ZM14 6.5L17.5 10" />
);
export const SaveIcon = createIcon(
  'SaveIcon',
  <path d="M5 4H16L20 8V19C20 19.6 19.6 20 19 20H5C4.4 20 4 19.6 4 19V5C4 4.4 4.4 4 5 4ZM8 4V8.5H15V4M7.5 20V13.5H16.5V20" />
);
export const DownloadIcon = createIcon(
  'DownloadIcon',
  <path d="M12 4V15M7 10L12 15L17 10M4 15V19C4 19.6 4.4 20 5 20H19C19.6 20 20 19.6 20 19V15" />
);
export const ArrowLeftIcon = createIcon(
  'ArrowLeftIcon',
  <path d="M20 12H4M10.5 5.5L4 12L10.5 18.5" />
);
export const ArrowRightIcon = createIcon(
  'ArrowRightIcon',
  <path d="M4 12H20M13.5 5.5L20 12L13.5 18.5" />
);
export const InfoIcon = createIcon(
  'InfoIcon',
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11V16.5M12 7.5V7.51" />
  </>
);
export const SuccessIcon = createIcon(
  'SuccessIcon',
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12.5L11 15.5L16 9.5" />
  </>
);
export const WarningIcon = createIcon(
  'WarningIcon',
  <path d="M12 3.5L2.5 20H21.5L12 3.5ZM12 10V14.5M12 17.2V17.21" />
);
export const ErrorIcon = createIcon(
  'ErrorIcon',
  <path d="M8.3 3H15.7L21 8.3V15.7L15.7 21H8.3L3 15.7V8.3L8.3 3ZM12 7.5V13M12 16.4V16.41" />
);
export const UserIcon = createIcon(
  'UserIcon',
  <>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20.5C4 16.5 7.6 14.5 12 14.5C16.4 14.5 20 16.5 20 20.5" />
  </>
);
