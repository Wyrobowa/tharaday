import { useId } from 'react';

/**
 * Generates a stable, unique component ID.
 * Returns the provided id if given, otherwise creates one prefixed with `ds-{prefix}-`.
 */
export const useComponentId = (prefix: string, id?: string): string => {
  const baseId = useId();

  return id ?? `ds-${prefix}-${baseId}`;
};
