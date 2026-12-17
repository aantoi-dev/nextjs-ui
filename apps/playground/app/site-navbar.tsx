"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Navbar, UserMenu, type NavbarItem } from "@obsidian/ui";

const items: NavbarItem[] = [
  { label: "Accueil", href: "/" },
  { label: "Projets", href: "/projets" },
  { label: "Équipe", href: "/equipe" },
  { label: "Contact", href: "/contact" },
];

function Logo() {
  return (
    <>
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <path d="M14 2 25 9v10l-11 7L3 19V9z" fill="var(--obs-color-accent)" />
        <path
          d="M14 2v24M3 9l11 6 11-6"
          stroke="var(--obs-color-bg)"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
      <span>Obsidian</span>
    </>
  );
}

export function SiteNavbar() {
  const pathname = usePathname();

  return (
    <Navbar
      logo={<Logo />}
      logoLabel="Obsidian, accueil"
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
