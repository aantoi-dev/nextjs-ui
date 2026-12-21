// Writes src/tokens.generated.ts from the web package's tokens.css: one source of colours
// for both packages. React Native has no CSS variables, rem, clamp() or color-mix(), so
// every value is computed here, for each theme.
//
//   node scripts/build-tokens.mjs           writes the file
//   node scripts/build-tokens.mjs --check   fails when the file is out of date (CI)
import { readFileSync, writeFileSync } from "node:fs";
import prettier from "prettier";

const SOURCE = new URL("../../ui/src/tokens/tokens.css", import.meta.url);
const TARGET = new URL("../src/tokens.generated.ts", import.meta.url);
const SCALE_SOURCE = new URL("../../ui/src/charts/scale.ts", import.meta.url);
const SCALE_TARGET = new URL("../src/charts/scale.generated.ts", import.meta.url);

/** Width used to compute the fluid sizes (clamp with vw): a common phone. */
const PHONE_WIDTH = 390;
const REM = 16;

const css = readFileSync(SOURCE, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

/** The custom properties of the block opened by this selector. */
const block = (selector) => {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`tokens.css has no "${selector}" block`);
  const body = css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start));
  return Object.fromEntries(
    [...body.matchAll(/--vulcan-([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [
      name,
      value.replace(/\s+/g, " ").trim(),
    ]),
  );
};

const light = block(":root");
const dark = { ...light, ...block(':root[data-theme="dark"]') };

const resolve = (theme, name) => {
  if (!(name in theme)) throw new Error(`Unknown token --vulcan-${name}`);
  return theme[name].replace(/var\(--vulcan-([\w-]+)\)/g, (_, other) => resolve(theme, other));
};

const round = (value) => Math.round(value * 1000) / 1000;

/** "1.5rem + 1.1vw" in px. */
const length = (value) =>
  round(
    value.split("+").reduce((sum, term) => {
      const match = /^(-?[\d.]+)(rem|px|vw|em)?$/.exec(term.trim());
      if (!match) throw new Error(`Cannot convert the length "${value}"`);
      const factor = { rem: REM, vw: PHONE_WIDTH / 100 }[match[2]] ?? 1;
      return sum + Number(match[1]) * factor;
    }, 0),
  );

const size = (name) => {
  const value = resolve(light, name);
  const fluid = /^clamp\(([^,]+),([^,]+),([^,]+)\)$/.exec(value);
  if (!fluid) return length(value);
  const [min, ideal, max] = fluid.slice(1).map(length);
  return Math.min(Math.max(ideal, min), max);
};

/** [r, g, b, a] of the notations used in tokens.css. */
const channels = (value) => {
  const hex = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(value);
  if (hex) return [...hex.slice(1).map((part) => Number.parseInt(part, 16)), 1];
  const rgb = /^rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)$/.exec(value);
  if (rgb) return rgb.slice(1).map(Number);
  const mix = /^color-mix\(in srgb, (.+) ([\d.]+)%, transparent\)$/.exec(value);
  if (mix) {
    const [r, g, b, a] = channels(mix[1]);
    return [r, g, b, round((a * Number(mix[2])) / 100)];
  }
  throw new Error(`Cannot convert the colour "${value}"`);
};

const color = (theme, name) => {
  const value = resolve(theme, name);
  if (value.startsWith("#")) return value.toLowerCase();
  return `rgba(${channels(value).join(", ")})`;
};

/** Shadows keep their CSS form, which React Native reads (boxShadow), in px. */
const shadow = (theme, name) =>
  resolve(theme, name)
    .replace(/(-?[\d.]+)rem/g, (_, value) => `${round(Number(value) * REM)}px`)
    .replace(/rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)/g, "rgba($1, $2, $3, $4)");

const camel = (name) => name.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());
const names = (prefix) =>
  Object.keys(light)
    .filter((name) => name.startsWith(prefix))
    .map((name) => name.slice(prefix.length));

const themeOf = (theme) => ({
  colors: Object.fromEntries(
    names("color-").map((name) => [camel(name), color(theme, `color-${name}`)]),
  ),
  chart: {
    series: names("chart-")
      .filter((name) => /^\d+$/.test(name))
      .map((name) => color(theme, `chart-${name}`)),
    line: color(theme, "chart-line"),
    grid: color(theme, "chart-grid"),
    axis: color(theme, "chart-axis"),
    band: color(theme, "chart-band"),
  },
  shadow: { sm: shadow(theme, "shadow-sm"), lg: shadow(theme, "shadow-lg") },
});

const sizes = (prefix) =>
  Object.fromEntries(names(prefix).map((name) => [name, size(`${prefix}${name}`)]));

const tokens = {
  space: sizes("space-"),
  radius: { ...sizes("radius-"), full: 9999 },
  text: sizes("text-"),
  leading: Number(light["leading-normal"]),
  heading: Object.fromEntries([1, 2, 3, 4, 5, 6].map((level) => [level, size(`heading-${level}`)])),
  duration: {
    fast: Number.parseInt(light["duration-fast"], 10),
    normal: Number.parseInt(light["duration-normal"], 10),
  },
  navbarHeight: size("navbar-bar-height"),
  /** Parts drawn on a photo, the same in both themes. */
  onPhoto: { eyebrow: color(light, "lava-300") },
};

const themes = { light: themeOf(light), dark: themeOf(dark) };

const output = await prettier.format(
  `// Generated from packages/ui/src/tokens/tokens.css by scripts/build-tokens.mjs. Do not edit.

export const tokens = ${JSON.stringify(tokens)} as const;

export const themes = ${JSON.stringify(themes)};
`,
  { ...(await prettier.resolveConfig(new URL(import.meta.url))), parser: "typescript" },
);

// The geometry of the charts has no DOM in it: the same file serves both packages.
const scale = `// Generated from packages/ui/src/charts/scale.ts by scripts/build-tokens.mjs. Do not edit.
${readFileSync(SCALE_SOURCE, "utf8").replace(/\r\n/g, "\n")}`;

const outputs = [
  [TARGET, output],
  [SCALE_TARGET, scale],
];

if (process.argv.includes("--check")) {
  const stale = outputs.filter(
    ([file, content]) => readFileSync(file, "utf8").replace(/\r\n/g, "\n") !== content,
  );
  if (stale.length > 0) {
    console.error("Generated files are out of date: run `npm run tokens -w @vulcan/native`.");
    process.exit(1);
  }
  console.log("✔ generated files match @vulcan/ui");
} else {
  for (const [file, content] of outputs) writeFileSync(file, content);
  console.log("✔ generated files written");
}
