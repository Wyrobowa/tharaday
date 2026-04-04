---
name: release
description: Run the full pre-release checklist and then execute release-it for the chosen bump type
user-invocable: true
---

# Release Tharaday

Run these steps in order. Stop and report if any step fails.

## 1 — Confirm clean state

```bash
git status
git log --oneline -5
```

Abort if there are uncommitted changes or if the branch is not `main`.

## 2 — Full pre-release checks

```bash
npm run lint
npm run format
npm run typecheck
npm test
npm run build
```

All five must pass before proceeding.

## 3 — Determine bump type

Ask the user which bump to use if not already specified:

- `patch` — bug fixes, no new features (`npm run release:patch`)
- `minor` — new backwards-compatible features (`npm run release:minor`)
- `major` — breaking changes (`npm run release:major`)
- `alpha` / `beta` — pre-releases (`npm run release:alpha` / `npm run release:beta`)

## 4 — Run release-it

```bash
npm run release:<bump>
```

release-it will:

- Bump the version in `package.json`
- Generate / update `CHANGELOG.md`
- Create a git tag
- Push the tag and commit to `origin`
- Trigger the GitHub release workflow

## 5 — Confirm

After release-it completes, confirm the tag was pushed:

```bash
git tag --sort=-version:refname | head -3
```

And remind the user to publish to npm if not done automatically:

```bash
npm run publish:npm
```
