import { DocsContainer, type DocsContainerProps } from '@storybook/addon-docs/blocks';
import { type PropsWithChildren, useMemo, useSyncExternalStore } from 'react';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';

import { applyTheme, createDocsTheme } from './theme.ts';

const subscribe = (callback: () => void) => {
  const channel = addons.getChannel();
  channel.on(GLOBALS_UPDATED, callback);

  return () => channel.off(GLOBALS_UPDATED, callback);
};

/** The theme from the toolbar. Pages without stories have no other way to get it. */
const getThemeName = (): string => {
  const channel = addons.getChannel();
  const [event] = channel.last(GLOBALS_UPDATED) ?? channel.last(SET_GLOBALS) ?? [];

  return event?.globals?.theme ?? 'light';
};

/** Docs pages in the theme chosen in the toolbar, not only the examples on them. */
export const ThemedDocsContainer = ({
  children,
  ...props
}: PropsWithChildren<DocsContainerProps>) => {
  const name = useSyncExternalStore(subscribe, getThemeName);
  const theme = useMemo(() => {
    applyTheme(name);

    return createDocsTheme(name);
  }, [name]);

  return (
    <DocsContainer {...props} theme={theme}>
      {children}
    </DocsContainer>
  );
};
