# Publishing

This package is set up to publish a compiled build from `dist/`.

## Build

```bash
npm run build
```

## Release and publish

This repo uses [`release-it`](https://github.com/release-it/release-it) with [`@release-it/conventional-changelog`](https://github.com/release-it/conventional-changelog) to bump the version, update `CHANGELOG.md`, commit, tag, and push — all in one command.

### How it works

1. **Run a release command locally** (see options below)
2. release-it bumps the version in `package.json`, updates `CHANGELOG.md` from conventional commits, creates a git commit and a `v*` tag, then pushes both to the remote automatically
3. **The `release.yml` GitHub Actions workflow triggers on the `v*` tag** and handles the rest: creates a GitHub Release and publishes to npmjs

### Release commands

```bash
# Auto-detect bump from conventional commits (recommended)
npm run release

# Explicit bump type
npm run release:patch   # 0.0.x — bug fixes
npm run release:minor   # 0.x.0 — new features
npm run release:major   # x.0.0 — breaking changes

# Pre-releases
npm run release:alpha   # e.g. 1.0.0-alpha.0
npm run release:beta    # e.g. 1.0.0-beta.0
```

release-it is interactive — it will show you what it's about to do and ask for confirmation before committing, tagging, and pushing.

### Commit message convention

Changelog generation reads [Conventional Commits](https://www.conventionalcommits.org/). Use these prefixes:

| Prefix                                            | Changelog section      | Bump  |
| ------------------------------------------------- | ---------------------- | ----- |
| `feat:`                                           | Features               | minor |
| `fix:`                                            | Bug Fixes              | patch |
| `perf:`                                           | Performance            | patch |
| `chore:`, `docs:`, `style:`, `refactor:`, `test:` | — (no changelog entry) | patch |
| `BREAKING CHANGE:` (footer) or `feat!:` / `fix!:` | Breaking Changes       | major |

### Manual publishing (emergency only)

To publish manually from your local machine (bypassing CI):

```bash
npm run publish:npm
```

**Note**: This command uses `--userconfig /dev/null` to prevent accidental overrides from a local `.npmrc`. Ensure you are logged in to npm (`npm login`) and have the required token.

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
