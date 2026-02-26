# Publishing

This package is set up to publish a compiled build from `dist/`.

## Build

```bash
npm run build
```

## Release and publish

This repo uses `standard-version` to bump the version, update `CHANGELOG.md`, and create a git tag.

1.  **Generate Release**: Pick one of the following to bump version and generate changelog:

```bash
npm run release
# or explicit bump
npm run release:patch
npm run release:minor
npm run release:major
```

2.  **Push and Automate**: Push the commit and tags:

```bash
git push --follow-tags
```

**The GitHub Actions release workflow automatically publishes to npmjs** and creates a GitHub Release when it sees a `v*` tag. This is the **recommended** way to publish.

### Manual publishing (Emergency only)

To publish manually from your local machine (bypassing CI):

```bash
npm run publish:npm
```

**Note**: This command uses `--userconfig /dev/null` by default to prevent accidental overrides of your local `.npmrc`. If you genuinely need to publish manually, ensure you are logged in to npm (`npm login`) and be aware that you might need to provide a token or configuration if your environment requires it. Usually, manual publishing is discouraged in favor of the CI/CD flow.

## Notes on registries

Publishing to npmjs via CI uses the `NPM_TOKEN` secret stored in GitHub. Manual publishing uses `npm run publish:npm`, which bypasses local `.npmrc`.

## Using a local package in another repo

From a consuming app, point to the local path:

```json
{
  "dependencies": {
    "tharaday": "file:../path-to-your-ds"
  }
}
```

Rebuild the Tharaday design system after changes so the consumer picks up new output.
