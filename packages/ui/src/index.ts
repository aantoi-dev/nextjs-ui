// Global styles (tokens + base) are injected at build time by vite.config.ts and
// compiled with every component's CSS into dist/styles.css.
// Consumers import "@vulcan/ui/styles.css" once in their root layout.

export * from "./components/Button";
export * from "./components/Input";
export * from "./components/Dialog";
export * from "./components/Avatar";
export * from "./components/UserMenu";
export * from "./components/Navbar";
export * from "./components/Badge";
export * from "./components/DataTable";
export * from "./components/EditPanel";
export { cx } from "./utils/cx";
export { isActiveHref } from "./utils/link";
export type { LinkComponent, LinkComponentProps } from "./utils/link";
