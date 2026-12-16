# Obsidian UI

Monorepo for **[@obsidian/ui](packages/ui/README.md)**, a component library for Next.js applications.

```
packages/ui/        the library (Vite + CSS Modules + Storybook + Vitest)
apps/playground/    Next.js app for integration testing (RSC / SSR)
scripts/            release packaging and CDN upload
.github/workflows/  CI and release
```

## Development

Requires Node ≥ 20.19.

```bash
npm install
npm run storybook        # component catalog → http://localhost:6006
npm run playground       # builds the library, then runs the Next.js app → http://localhost:3000
npm test                 # Vitest tests
npm run lint && npm run typecheck
npm run build            # builds the library (also checks "use client" directives)
```

### Adding a component

1. Create `packages/ui/src/components/<Name>/` with `<Name>.tsx`, `<Name>.module.css`, `<Name>.test.tsx`, `<Name>.stories.tsx` and `index.ts`.
2. Put `"use client";` on the first line **only** if the component uses hooks, event handlers or browser APIs.
3. Export the component from `packages/ui/src/index.ts`.
4. Wrap CSS rules in `@layer obsidian.components { … }` and use only `--obs-*` tokens.

## Versioning and releases

1. In every PR that changes the library, run `npm run changeset` and pick patch, minor or major.
2. After the merge to `main`, CI opens a "Version Packages" PR (version bump and CHANGELOG).
3. Merging that PR automatically publishes `vX.Y.Z`:
   - a commit on the **`release`** branch containing the built package, tagged `vX.Y.Z` (→ `npm i github:aantoi-dev/nextjs-ui#vX.Y.Z`);
   - a **GitHub Release** with the `.tgz` attached;
   - an upload to the **CDN**, if one is configured.

### GitHub setup (one-time)

- _Settings → Actions → General → Workflow permissions_: enable "Read and write" **and** "Allow GitHub Actions to create and approve pull requests".

### CDN setup (optional)

Uploads go through [rclone](https://rclone.org), which supports S3, Cloudflare R2, OVH, GCS, SFTP, FTP…

| Where               | Name                | Example                                     |
| ------------------- | ------------------- | ------------------------------------------- |
| Repository variable | `CDN_RCLONE_REMOTE` | `cdn:my-bucket`                             |
| Repository variable | `CDN_PUBLIC_URL`    | `https://cdn.mydomain.com`                  |
| Repository variable | `CDN_BASE_PATH`     | `ui` (default)                              |
| Repository secret   | `RCLONE_CONFIG`     | contents of an `rclone.conf` defining `cdn` |

Published layout:

```
<CDN_PUBLIC_URL>/ui/<version>/   obsidian-ui-<version>.tgz, styles.css, tokens.css, manifest.json   (immutable cache)
<CDN_PUBLIC_URL>/ui/latest/      same files                                                          (5-minute cache)
```

Local dry run, nothing uploaded: `npm run build && node scripts/prepare-release.mjs && npm run cdn:prepare` (generates `cdn/`).
