# Publishing

This package is set up to publish a compiled build from `dist/`.

## Build

```bash
npm run build
```

## Release and publish

This repo uses `standard-version` to bump the version, update `CHANGELOG.md`, and create a git tag.

Pick one:

```bash
npm run release
# or explicit bump
npm run release:patch
npm run release:minor
npm run release:major
```

Push the commit + tags:

```bash
git push --follow-tags
```

The GitHub Actions release workflow publishes to npmjs and creates a GitHub Release when it sees a `v*` tag. CI itself does not run on tag pushes. The workflow checks whether the version already exists on npmjs and skips publishing if it does.

To publish manually (skip CI):

```bash
npm run publish:npm
```

## Notes on registries

This repo keeps a `.npmrc` for `@wyrobowa/*` GitHub Packages installs. Publishing to npmjs uses
`npm run publish:npm`, which bypasses local `.npmrc` to avoid accidental GitHub Packages publishing.

## Using a local package in another repo

From a consuming app, point to the local path:

```json
{
  "dependencies": {
    "@wyrobowa/thales": "file:../path-to-your-ds"
  }
}
```

Rebuild the Thales design system after changes so the consumer picks up new output.
