"use client";

import * as RadixDialog from "@radix-ui/react-dialog";
import { useEffect, useState, type ComponentPropsWithRef, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import { isActiveHref, type LinkComponent } from "../../utils/link";
import styles from "./Navbar.module.css";

/** Width from which the section links are shown inline (keep in sync with Navbar.module.css). */
const DESKTOP_QUERY = "(min-width: 64rem)";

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

const unread = (count: number) => `${count} non lu${count > 1 ? "s" : ""}`;

/**
 * Responsive top navigation bar: logo left, section links centered, profile right.
 * Its look follows the theme (--vulcan-navbar-* tokens): frosted glass with a tinted pill
 * on the active link in light mode, basalt with a glowing lava underline in dark mode.
 *
 * - ≥ 1024px: links inline.
 * - < 1024px (phones, tablets portrait, phones in landscape): hamburger + left drawer.
 * - Bar 64px tall; compact 48px on phones in landscape (see --vulcan-navbar-bar-height).
 */
export function Navbar({
  logo,
  logoHref = "/",
  logoLabel = "Accueil",
  items,
  activeHref,
  linkComponent: Link = "a",
  profile,
  drawerFooter,
  navLabel = "Navigation principale",
  openMenuLabel = "Ouvrir le menu",
  closeMenuLabel = "Fermer le menu",
  badgeLabel = unread,
  className,
  ...props
}: NavbarProps) {
  const [open, setOpen] = useState(false);

  // Close the drawer after a navigation (e.g. browser back/forward).
  const [lastActiveHref, setLastActiveHref] = useState(activeHref);
  if (activeHref !== lastActiveHref) {
    setLastActiveHref(activeHref);
    setOpen(false);
  }

  // Close the drawer when the viewport grows to the desktop layout (rotation, resize).
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const query = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const isActive = (item: NavbarItem) => item.active ?? isActiveHref(item.href, activeHref);
  const pending = items.reduce((sum, item) => sum + Math.max(item.badge ?? 0, 0), 0);

  const renderLinks = (variant: "inline" | "drawer") =>
    items.map((item) => {
      const active = isActive(item);
      return (
        <li key={item.href}>
          <Link
            href={item.href}
            aria-current={active ? "page" : undefined}
            data-active={active || undefined}
            className={variant === "inline" ? styles.link : styles.drawerLink}
            onClick={variant === "drawer" ? () => setOpen(false) : undefined}
          >
            {item.icon && (
              <span className={styles.linkIcon} aria-hidden="true">
                {item.icon}
              </span>
            )}
            <span>{item.label}</span>
            {(item.badge ?? 0) > 0 && (
              <span className={styles.badge}>
                <span aria-hidden="true">{item.badge! > 99 ? "99+" : item.badge}</span>
                <span className={styles.srOnly}>{`, ${badgeLabel(item.badge!)}`}</span>
              </span>
            )}
          </Link>
        </li>
      );
    });

  return (
    <header className={cx(styles.navbar, className)} {...props}>
      <div className={styles.inner}>
        <div className={styles.start}>
          <RadixDialog.Root open={open} onOpenChange={setOpen}>
            <RadixDialog.Trigger
              className={styles.menuButton}
              aria-label={pending > 0 ? `${openMenuLabel}, ${badgeLabel(pending)}` : openMenuLabel}
            >
              <MenuIcon />
              {pending > 0 && <span className={styles.menuDot} aria-hidden="true" />}
            </RadixDialog.Trigger>
            <RadixDialog.Portal>
              <RadixDialog.Overlay className={styles.overlay} />
              <RadixDialog.Content className={styles.drawer} aria-describedby={undefined}>
                <RadixDialog.Title className={styles.srOnly}>{navLabel}</RadixDialog.Title>
                <div className={styles.drawerHeader}>
                  <Link
                    href={logoHref}
                    aria-label={logoLabel}
                    className={styles.logo}
                    onClick={() => setOpen(false)}
                  >
                    {logo}
                  </Link>
                  <RadixDialog.Close className={styles.menuButton} aria-label={closeMenuLabel}>
                    <CloseIcon />
                  </RadixDialog.Close>
                </div>
                <nav aria-label={navLabel} className={styles.drawerNav}>
                  <ul className={styles.drawerList}>{renderLinks("drawer")}</ul>
                </nav>
                {drawerFooter && <div className={styles.drawerFooter}>{drawerFooter}</div>}
              </RadixDialog.Content>
            </RadixDialog.Portal>
          </RadixDialog.Root>

          <Link href={logoHref} aria-label={logoLabel} className={styles.logo}>
            {logo}
          </Link>
        </div>

        <nav aria-label={navLabel} className={styles.center}>
          <ul className={styles.list}>{renderLinks("inline")}</ul>
        </nav>

        <div className={styles.end}>{profile}</div>
      </div>
    </header>
  );
}

function MenuIcon() {
  return (
    <svg width="1.25rem" height="1.25rem" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3 5h14M3 10h14M3 15h14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="1.25rem" height="1.25rem" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M5 5l10 10M15 5L5 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
