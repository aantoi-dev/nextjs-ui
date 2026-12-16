/// <reference types="vitest/config" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import pkg from "./package.json" with { type: "json" };

/**
 * Preserves module-level directives ("use client" / "use server") per file.
 *
 * With `preserveModules`, each source module becomes its own output chunk, so we
 * record which source files start with a directive and re-prepend it to the
 * matching chunk. This lets Next.js treat only the interactive components as
 * client components while the rest stays server-renderable.
 */
function preserveDirectives(): Plugin {
  const directiveByModule = new Map<string, string>();
  const DIRECTIVE_RE =
    /^\s*(?:\/\/[^\n]*\n\s*|\/\*[\s\S]*?\*\/\s*)*(["'])(use client|use server)\1;?/;

  return {
    name: "obsidian:preserve-directives",
    enforce: "pre",
    transform(code, id) {
      const match = DIRECTIVE_RE.exec(code);
      if (match?.[2]) directiveByModule.set(id, match[2]);
      return null;
    },
    renderChunk(code, chunk) {
      const directive = chunk.facadeModuleId && directiveByModule.get(chunk.facadeModuleId);
      if (!directive) return null;
      const stripped = code.replace(/^\s*(["'])use (client|server)\1;?\s*/, "");
      return { code: `"${directive}";\n${stripped}`, map: null };
    },
  };
}

/** Ships the raw design tokens as a standalone stylesheet (also served by the CDN). */
function emitTokensCss(): Plugin {
  return {
    name: "obsidian:emit-tokens",
    apply: "build",
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "tokens.css",
        source: readFileSync(resolve(import.meta.dirname, "src/tokens/tokens.css"), "utf8"),
      });
    },
  };
}

/** Pulls the global stylesheet into the build without exposing a CSS import in index.d.ts. */
function injectGlobalStyles(): Plugin {
  const entry = resolve(import.meta.dirname, "src/index.ts").replace(/\\/g, "/");
  return {
    name: "obsidian:inject-global-styles",
    apply: "build",
    transform(code, id) {
      if (id.replace(/\\/g, "/") !== entry) return null;
      return { code: `import "./styles/index.css";\n${code}`, map: null };
    },
  };
}

const external = [
  ...Object.keys(pkg.peerDependencies ?? {}),
  ...Object.keys((pkg as { dependencies?: Record<string, string> }).dependencies ?? {}),
];

export default defineConfig({
  plugins: [preserveDirectives(), injectGlobalStyles(), react(), emitTokensCss()],
  css: {
    modules: {
      // Stable, readable, collision-safe class names for consumers' devtools.
      generateScopedName: "obs-[name]__[local]__[hash:base64:5]",
    },
  },
  build: {
    target: "es2022",
    sourcemap: true,
    minify: false,
    cssCodeSplit: false,
    emptyOutDir: true,
    lib: {
      entry: resolve(import.meta.dirname, "src/index.ts"),
      formats: ["es"],
      cssFileName: "styles",
    },
    rolldownOptions: {
      external: (id) =>
        external.some((dep) => id === dep || id.startsWith(`${dep}/`)) ||
        id.startsWith("react/") ||
        id.startsWith("react-dom/"),
      output: {
        preserveModules: true,
        preserveModulesRoot: "src",
        entryFileNames: "[name].js",
      },
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    css: { modules: { classNameStrategy: "non-scoped" } },
  },
});
