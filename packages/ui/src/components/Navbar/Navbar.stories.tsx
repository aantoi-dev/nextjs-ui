import type { Meta, StoryObj } from "@storybook/react-vite";
import { UserMenu } from "../UserMenu";
import { Navbar, type NavbarItem } from "./Navbar";

const items: NavbarItem[] = [
  { label: "Accueil", href: "/" },
  { label: "Projets", href: "/projets" },
  { label: "Équipe", href: "/equipe" },
  { label: "Documentation", href: "/docs" },
  { label: "Contact", href: "/contact" },
];

const Logo = () => (
  <>
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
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

const profile = (
  <UserMenu
    user={{ name: "Ada Lovelace", email: "ada@exemple.fr" }}
    items={[
      { label: "Profil", href: "#profil" },
      { label: "Paramètres", href: "#parametres" },
      { label: "Déconnexion", onSelect: () => {}, variant: "danger", separatorBefore: true },
    ]}
  />
);

const meta = {
  title: "Components/Navbar",
  component: Navbar,
  parameters: { layout: "fullscreen" },
  args: {
    logo: <Logo />,
    logoLabel: "Vulcan, accueil",
    items,
    activeHref: "/projets",
    profile,
  },
  render: (args) => (
    <>
      <Navbar {...args} />
      <main style={{ padding: "1.5rem", maxWidth: "45rem", margin: "0 auto" }}>
        {Array.from({ length: 12 }, (_, i) => (
          <p key={i} style={{ color: "var(--vulcan-color-fg-muted)" }}>
            Contenu de la page, paragraphe {i + 1}. Faites défiler pour vérifier que la barre reste
            visible.
          </p>
        ))}
      </main>
    </>
  ),
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const MobilePortrait: Story = {
  globals: { viewport: { value: "mobile2", isRotated: false } },
};

export const MobileLandscape: Story = {
  globals: { viewport: { value: "mobile2", isRotated: true } },
};

export const Tablet: Story = {
  globals: { viewport: { value: "tablet", isRotated: false } },
};

export const WithImageAvatar: Story = {
  args: {
    profile: (
      <UserMenu
        user={{
          name: "Ada Lovelace",
          email: "ada@exemple.fr",
          image: "https://i.pravatar.cc/80?img=47",
        }}
        items={[{ label: "Profil", href: "#profil" }]}
      />
    ),
  },
};

export const WithoutProfile: Story = { args: { profile: undefined } };
