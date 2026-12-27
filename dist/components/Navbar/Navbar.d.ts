import { type ComponentPropsWithRef, type ReactNode } from "react";
import { type LinkComponent } from "../../utils/link";
export interface NavbarItem {
    label: ReactNode;
    href: string;
    /** Optional leading icon. */
    icon?: ReactNode;
    /** Overrides the automatic active detection for this entry. */
    active?: boolean;
    /** Count shown after the label, e.g. unread messages. Hidden at 0; "99+" above 99. */
    badge?: number;
}
export interface NavbarProps extends Omit<ComponentPropsWithRef<"header">, "children"> {
    /** Logo (image, SVG or text), rendered on the left inside a link to `logoHref`. */
    logo: ReactNode;
    /** @default "/" */
    logoHref?: string;
    /** Accessible label of the logo link. @default "Accueil" */
    logoLabel?: string;
    /** Section links, centered on large screens and in the side drawer on small ones. */
    items: NavbarItem[];
    /**
     * Current path (e.g. `usePathname()` from next/navigation): the matching entry
     * is highlighted and gets `aria-current="page"`.
     */
    activeHref?: string;
    /** Link component, e.g. `Link` from next/link. @default "a" */
    linkComponent?: LinkComponent;
    /** Right-hand area, typically a `<UserMenu />`. */
    profile?: ReactNode;
    /** Extra content at the bottom of the mobile drawer. */
    drawerFooter?: ReactNode;
    /** Accessible label of the <nav> landmarks. @default "Navigation principale" */
    navLabel?: string;
    /** @default "Ouvrir le menu" */
    openMenuLabel?: string;
    /** @default "Fermer le menu" */
    closeMenuLabel?: string;
    /** Spoken text of an entry's badge. @default (n) => `${n} non lu(s)` */
    badgeLabel?: (count: number) => string;
}
/**
 * Responsive top navigation bar: logo left, section links centered, profile right.
 * Its look follows the theme (--vulcan-navbar-* tokens): frosted glass with a tinted pill
 * on the active link in light mode, basalt with a glowing lava underline in dark mode.
 *
 * - ≥ 1024px: links inline.
 * - < 1024px (phones, tablets portrait, phones in landscape): hamburger + left drawer.
 * - Bar 64px tall; compact 48px on phones in landscape (see --vulcan-navbar-bar-height).
 */
export declare function Navbar({ logo, logoHref, logoLabel, items, activeHref, linkComponent: Link, profile, drawerFooter, navLabel, openMenuLabel, closeMenuLabel, badgeLabel, className, ...props }: NavbarProps): import("react").JSX.Element;
