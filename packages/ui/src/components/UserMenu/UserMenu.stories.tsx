import type { Meta, StoryObj } from "@storybook/react-vite";
import { UserMenu } from "./UserMenu";

const meta = {
  title: "Components/UserMenu",
  component: UserMenu,
  args: {
    user: { name: "Ada Lovelace", email: "ada@exemple.fr" },
    items: [
      { label: "Profil", href: "#profil" },
      { label: "Paramètres", href: "#parametres" },
      { label: "Déconnexion", onSelect: () => {}, variant: "danger", separatorBefore: true },
    ],
  },
} satisfies Meta<typeof UserMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithImage: Story = {
  args: {
    user: {
      name: "Ada Lovelace",
      email: "ada@exemple.fr",
      image: "https://i.pravatar.cc/80?img=47",
    },
  },
};
