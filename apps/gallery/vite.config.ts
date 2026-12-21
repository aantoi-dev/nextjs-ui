import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

// The gallery reads the sources of the library, on react-native-web.
export default defineConfig({
  plugins: [react()],
  define: { __DEV__: "true", "process.env.NODE_ENV": JSON.stringify("development") },
  // react-native-svg imports native-only modules that its web version never calls.
  build: { rolldownOptions: { shimMissingExports: true } },
  optimizeDeps: { rolldownOptions: { shimMissingExports: true } },
  resolve: {
    alias: {
      "@vulcan/native": fileURLToPath(new URL("../../packages/native/src", import.meta.url)),
      "@react-native/assets-registry/registry": "react-native-web/dist/modules/AssetRegistry",
      "react-native": "react-native-web",
    },
    extensions: [".web.tsx", ".web.ts", ".web.js", ".tsx", ".ts", ".mjs", ".js", ".json"],
  },
});
