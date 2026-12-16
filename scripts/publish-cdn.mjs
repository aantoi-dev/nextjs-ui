// Lays out the CDN tree and, if configured, uploads it with rclone (works with S3, R2,
// OVH, GCS, Azure, SFTP, FTP… — any rclone backend).
//
//   cdn/<CDN_BASE_PATH>/<version>/{obsidian-ui-<version>.tgz, styles.css, tokens.css, manifest.json}
//   cdn/<CDN_BASE_PATH>/latest/...   (same files, short cache)
//
// Env:
//   CDN_RCLONE_REMOTE  rclone destination, e.g. "mycdn:my-bucket". Unset → dry run (local tree only).
//   CDN_BASE_PATH      path prefix on the CDN. Default: "ui".
//   CDN_PUBLIC_URL     public base URL, used in logs/manifest. Default: "https://cdn.example.com".
//
// Run after `node scripts/prepare-release.mjs`.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const pkg = JSON.parse(readFileSync(join(root, "packages/ui/package.json"), "utf8"));
const version = pkg.version;
const tgzName = `${pkg.name.replace(/^@/, "").replace("/", "-")}-${version}.tgz`;
const tgzPath = join(root, "release", tgzName);
const dist = join(root, "packages/ui/dist");

const basePath = (process.env.CDN_BASE_PATH || "ui").replace(/^\/+|\/+$/g, "");
const publicUrl = (process.env.CDN_PUBLIC_URL || "https://cdn.example.com").replace(/\/+$/, "");
const remote = process.env.CDN_RCLONE_REMOTE;

if (!existsSync(tgzPath)) {
  console.error(`✖ ${tgzPath} is missing: run \`node scripts/prepare-release.mjs\` first.`);
  process.exit(1);
}

const cdnRoot = join(root, "cdn");
const versionDir = join(cdnRoot, basePath, version);
const latestDir = join(cdnRoot, basePath, "latest");
rmSync(cdnRoot, { recursive: true, force: true });
mkdirSync(versionDir, { recursive: true });

cpSync(tgzPath, join(versionDir, tgzName));
cpSync(join(dist, "styles.css"), join(versionDir, "styles.css"));
cpSync(join(dist, "tokens.css"), join(versionDir, "tokens.css"));

const base = `${publicUrl}/${basePath}/${version}`;
writeFileSync(
  join(versionDir, "manifest.json"),
  `${JSON.stringify(
    {
      name: pkg.name,
      version,
      publishedAt: new Date().toISOString(),
      files: {
        tarball: `${base}/${tgzName}`,
        styles: `${base}/styles.css`,
        tokens: `${base}/tokens.css`,
      },
    },
    null,
    2,
  )}\n`,
);
cpSync(versionDir, latestDir, { recursive: true });

console.log(`✔ CDN tree ready in cdn/${basePath}/{${version},latest}`);

if (!remote) {
  console.log("ℹ CDN_RCLONE_REMOTE not set: dry run, nothing uploaded.");
  process.exit(0);
}

const rclone = (args) => execFileSync("rclone", args, { stdio: "inherit" });
const dest = `${remote.replace(/\/+$/, "")}/${basePath}`;

// Versioned files never change: cache forever, and refuse to overwrite a published version.
rclone([
  "copy",
  versionDir,
  `${dest}/${version}`,
  "--immutable",
  "--header-upload",
  "Cache-Control: public, max-age=31536000, immutable",
]);
// `latest` moves with each release: short cache.
rclone([
  "sync",
  latestDir,
  `${dest}/latest`,
  "--header-upload",
  "Cache-Control: public, max-age=300",
]);

console.log(`✔ Uploaded to ${dest}/{${version},latest}`);
console.log(`  npm i ${base}/${tgzName}`);
