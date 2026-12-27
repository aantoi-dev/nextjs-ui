"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Navbar, UserMenu, type NavbarItem } from "@vulcan/ui";

const items: NavbarItem[] = [
  { label: "Accueil", href: "/" },
  { label: "Projets", href: "/projets" },
  { label: "Programmes", href: "/programmes" },
  { label: "Suivi", href: "/suivi" },
  { label: "Messages", href: "/messages", badge: 3 },
  { label: "Équipe", href: "/equipe" },
  { label: "Contact", href: "/contact" },
];

function Logo() {
  return (
    <>
      <svg width="1.75rem" height="1.75rem" viewBox="0 0 28 28" aria-hidden="true">
        <path d="M2 25 11 10h6l9 15z" fill="currentColor" />
        <path d="M11 10h6l-1.2 2.4h-3.6z" fill="var(--vulcan-color-accent)" />
        <path
          d="M13 12.4 12 18l1.4 3"
          stroke="var(--vulcan-color-accent)"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M14 7V3M10.5 8 8.5 5M17.5 8l2-3"
          stroke="var(--vulcan-color-accent)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <span>Vulcan</span>
    </>
  );
}

export function SiteNavbar() {
  const pathname = usePathname();

  return (
    <Navbar
      logo={<Logo />}
      logoLabel="Vulcan, accueil"
      items={items}
      activeHref={pathname}
      linkComponent={Link}
      profile={
        <UserMenu
          user={{ name: "Ada Lovelace", email: "ada@exemple.fr" }}
          linkComponent={Link}
          items={[
            { label: "Profil", href: "/profil" },
            { label: "Paramètres", href: "/parametres" },
            {
              label: "Déconnexion",
              variant: "danger",
              separatorBefore: true,
              onSelect: () => alert("Déconnexion"),
            },
          ]}
        />
      }
    />
  );
}
