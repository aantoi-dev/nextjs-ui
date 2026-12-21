// Assembles the installable package from packages/ui/dist:
//   release/package/                 → content pushed to the `release` branch (tag vX.Y.Z)
//   release/vulcan-ui-X.Y.Z.tgz    → attached to the GitHub Release and uploaded to the CDN
// Run after `npm run build`.
import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
/** Folder of the package in packages/: `ui` (default) or `native`. */
const name = process.argv[2] ?? "ui";
const pkgDir = join(root, "packages", name);
const outDir = join(root, "release");
const stageDir = join(outDir, "package");

if (!existsSync(join(pkgDir, "dist/index.js"))) {
  console.error(`✖ packages/${name}/dist is missing: run \`npm run build\` first.`);
  process.exit(1);
}

const pkg = JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8"));

// Consumers installing from git must not need any build tooling: drop scripts & devDependencies.
const { scripts: _scripts, devDependencies: _dev, ...publishedPkg } = pkg;

rmSync(outDir, { recursive: true, force: true });
mkdirSync(stageDir, { recursive: true });
cpSync(join(pkgDir, "dist"), join(stageDir, "dist"), { recursive: true });
for (const file of ["README.md", "CHANGELOG.md"]) {
  if (existsSync(join(pkgDir, file))) cpSync(join(pkgDir, file), join(stageDir, file));
}
if (existsSync(join(root, "LICENSE"))) cpSync(join(root, "LICENSE"), join(stageDir, "LICENSE"));
writeFileSync(join(stageDir, "package.json"), `${JSON.stringify(publishedPkg, null, 2)}\n`);

const tgz = execSync("npm pack --silent --pack-destination ..", { cwd: stageDir, encoding: "utf8" })
  .trim()
  .split("\n")
  .pop();

console.log(`✔ release/package ready (${pkg.name}@${pkg.version})`);
console.log(`✔ release/${tgz}`);

if (process.env.GITHUB_OUTPUT) {
  writeFileSync(process.env.GITHUB_OUTPUT, `version=${pkg.version}\ntarball=release/${tgz}\n`, {
    flag: "a",
  });
}
