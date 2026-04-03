import * as publicApi from './index.ts';

/**
 * Smoke test for the public barrel export.
 * Verifies that every named runtime export actually resolves to a defined
 * value — catches circular-dependency or bad re-export bugs that would
 * cause an export to silently be undefined at runtime.
 */
describe('public API — barrel exports', () => {
  it('has at least one export', () => {
    expect(Object.keys(publicApi).length).toBeGreaterThan(0);
  });

  it.each(Object.entries(publicApi))('%s is defined', (_name, value) => {
    expect(value).toBeDefined();
  });
});
