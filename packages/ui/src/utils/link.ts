import type { AnchorHTMLAttributes, ComponentType, Ref } from "react";

/** Props the library passes to a link component. */
export type LinkComponentProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  ref?: Ref<HTMLAnchorElement>;
};

/**
 * Component used to render internal links: `"a"` by default, or your router's link
 * (e.g. `next/link`'s `Link`) for client-side navigation and prefetching.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type LinkComponent = "a" | ComponentType<any>;

/**
 * Whether `href` should be marked active for the current location.
 * "/" only matches exactly; other routes also match their sub-routes
 * ("/projets" is active on "/projets/42").
 */
export function isActiveHref(href: string, activeHref: string | undefined): boolean {
  if (!activeHref) return false;
  const clean = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path);
  const target = clean(href.split(/[?#]/)[0] ?? href);
  const current = clean(activeHref.split(/[?#]/)[0] ?? activeHref);
  if (target === "/") return current === "/";
  return current === target || current.startsWith(`${target}/`);
}
