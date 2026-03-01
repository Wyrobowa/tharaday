import clsx from 'clsx';

import './Header.module.css';
import styles from './Header.module.css';
import type { HeaderProps } from './Header.types.ts';
import { Button } from '../Button/Button.tsx';
import type { ButtonProps } from '../Button/Button.types.ts';

export const Header = ({
  id,
  logo,
  title,
  user,
  onLogin,
  onLogout,
  onCreateAccount,
  className,
  maxWidth,
}: HeaderProps) => {
  const buttonProps = { size: 'sm', intent: 'info' } as ButtonProps;

  return (
    <header id={id} className={clsx(styles.root, className)}>
      <div className={styles.container} style={{ maxWidth }}>
        <div className={styles.sideContainer}>
          {logo}
          <h1 className={styles.title}>{title}</h1>
        </div>
        <div className={styles.sideContainer}>
          {user ? (
            <>
              <span className={styles.welcome}>
                Welcome, <b>{user.name}</b>!
              </span>
              <Button {...buttonProps} onClick={onLogout} children="Log out" />
            </>
          ) : (
            <>
              <Button {...buttonProps} onClick={onLogin} children="Log in" />
              <Button
                size="sm"
                intent="info"
                variant="solid"
                onClick={onCreateAccount}
                children="Sign up"
              />
            </>
          )}
        </div>
      </div>
    </header>
  );
};
