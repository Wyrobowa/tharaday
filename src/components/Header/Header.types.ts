import type { ReactNode } from 'react';

type User = {
  /** Shown in the welcome text. */
  name: string;
};

export interface HeaderProps {
  /** Id of the header element. */
  id?: string;
  /** Extra class for the outer element. */
  className?: string;
  /** Widest the content gets; the bar itself stays full width. */
  maxWidth?: string | number;
  /** Shown first, before the title. */
  logo?: ReactNode;
  /** Name of the app, shown as the page's `h1`. */
  title?: ReactNode;
  /** The signed-in person. When set, shows a welcome text and a Log out button. */
  user?: User;
  /** Called by the Log in button, which only shows when this is set and there is no `user`. */
  onLogin?: () => void;
  /** Called by the Log out button. */
  onLogout?: () => void;
  /** Called by the Sign up button, which only shows when this is set and there is no `user`. */
  onCreateAccount?: () => void;
}
