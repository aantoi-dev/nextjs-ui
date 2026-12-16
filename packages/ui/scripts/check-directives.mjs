// Fails the build if a source file declaring "use client" lost its directive in dist/.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const SRC = fileURLToPath(new URL("../src/", import.meta.url));
const DIST = fileURLToPath(new URL("../dist/", import.meta.url));

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const isSource = (f) =>
  /\.(tsx?)$/.test(f) && !/\.(test|stories)\.tsx?$/.test(f) && !f.endsWith(".d.ts");
const DIRECTIVE = /^\s*["']use client["']/;
const errors = [];
let checked = 0;

for (const file of walk(SRC).filter(isSource)) {
  if (!DIRECTIVE.test(readFileSync(file, "utf8"))) continue;
  const out = join(DIST, relative(SRC, file).replace(/\.tsx?$/, ".js"));
  checked++;
  if (!existsSync(out)) errors.push(`missing output: ${relative(DIST, out)}`);
  else if (!DIRECTIVE.test(readFileSync(out, "utf8")))
    errors.push(`directive lost: ${relative(DIST, out)}`);
}

if (!existsSync(join(DIST, "styles.css"))) errors.push("missing dist/styles.css");
if (!existsSync(join(DIST, "tokens.css"))) errors.push("missing dist/tokens.css");

if (errors.length) {
  console.error(`✖ check-directives:\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log(
  `✔ check-directives: ${checked} client module(s) keep "use client", CSS assets present.`,
);
