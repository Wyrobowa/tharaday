import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'solid' | 'subtle' | 'outline';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type ButtonIntent = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

interface ButtonBaseProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** How strong it looks. Use `solid` for the main action. */
  variant?: ButtonVariant;
  /** Height of the button and size of its text. */
  size?: ButtonSize;
  /** Color that hints at the meaning, e.g. `danger` for Delete. */
  intent?: ButtonIntent;
  /** Shows a spinner and ignores clicks, but keeps keyboard focus. */
  isLoading?: boolean;
  /** Stretches to the width of the container. */
  fullWidth?: boolean;
  /** Extra class for the button. */
  className?: string;
}

/** A button with text, optionally with a leading icon. */
interface ButtonWithTextProps extends ButtonBaseProps {
  /** Shown before the text. Without text, the button is square and needs an `aria-label`. */
  icon?: ReactNode;
}

/** An icon-only, square button. It needs an aria-label, since it has no visible text. */
interface IconOnlyButtonProps extends ButtonBaseProps {
  /** Shown before the text. Without text, the button is square and needs an `aria-label`. */
  icon: ReactNode;
  children?: never;
  /** Names the button for screen readers. */
  'aria-label': string;
}

export type ButtonProps = ButtonWithTextProps | IconOnlyButtonProps;
