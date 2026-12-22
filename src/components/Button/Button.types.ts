import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'solid' | 'subtle' | 'outline';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type ButtonIntent = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

interface ButtonBaseProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  intent?: ButtonIntent;
  isLoading?: boolean;
  fullWidth?: boolean;
  className?: string;
}

/** A button with text, optionally with a leading icon. */
interface ButtonWithTextProps extends ButtonBaseProps {
  icon?: ReactNode;
}

/** An icon-only, square button. It needs an aria-label, since it has no visible text. */
interface IconOnlyButtonProps extends ButtonBaseProps {
  icon: ReactNode;
  children?: never;
  'aria-label': string;
}

export type ButtonProps = ButtonWithTextProps | IconOnlyButtonProps;
