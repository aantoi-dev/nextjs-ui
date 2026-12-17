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
export type LinkComponent = "a" | ComponentType<any>;
/**
 * Whether `href` should be marked active for the current location.
 * "/" only matches exactly; other routes also match their sub-routes
 * ("/projets" is active on "/projets/42").
 */
export declare function isActiveHref(href: string, activeHref: string | undefined): boolean;
