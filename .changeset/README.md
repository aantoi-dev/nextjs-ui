# Changesets

Every PR that changes `@obsidian/ui` adds a changeset:

```bash
npm run changeset
```

Pick the version type (patch / minor / major) and describe the change.
After the merge to `main`, CI opens a "Version Packages" PR; merging that PR publishes the release.
