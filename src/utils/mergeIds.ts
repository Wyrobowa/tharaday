/** Joins ids for `aria-describedby` and `aria-labelledby`, skipping missing ones. */
export const mergeIds = (...ids: (string | false | undefined)[]): string | undefined =>
  ids.filter(Boolean).join(' ') || undefined;
