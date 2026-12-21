import { defineConfig } from "vitest/config";

// The components run on react-native-web in jsdom: quick tests of behaviour and
// accessibility. The apps test them again on React Native itself.
export default defineConfig({
  resolve: {
    // The ES builds: the CommonJS ones call require("react-native"), which no alias reaches.
    mainFields: ["module", "main"],
    alias: {
      "@react-native/assets-registry/registry": "react-native-web/dist/modules/AssetRegistry",
      "react-native": "react-native-web",
    },
    extensions: [".web.tsx", ".web.ts", ".web.js", ".tsx", ".ts", ".mjs", ".js", ".json"],
  },
  define: { __DEV__: true },
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.tsx"],
    server: { deps: { inline: [/react-native/] } },
  },
});
