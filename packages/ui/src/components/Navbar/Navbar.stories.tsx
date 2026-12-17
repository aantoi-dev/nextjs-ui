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
      <path d="M14 2 25 9v10l-11 7L3 19V9z" fill="var(--obs-color-accent)" />
      <path d="M14 2v24M3 9l11 6 11-6" stroke="var(--obs-color-bg)" strokeWidth="1.5" fill="none" />
    </svg>
    <span>Obsidian</span>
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
    logoLabel: "Obsidian, accueil",
    items,
    activeHref: "/projets",
    profile,
  },
  render: (args) => (
    <>
      <Navbar {...args} />
      <main style={{ padding: 24, maxWidth: 720, margin: "0 auto" }}>
        {Array.from({ length: 12 }, (_, i) => (
          <p key={i} style={{ color: "var(--obs-color-fg-muted)" }}>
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
