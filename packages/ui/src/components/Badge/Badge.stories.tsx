import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  args: { children: "En cours", variant: "accent", dot: true },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
      <Badge variant="accent" dot>
        En cours
      </Badge>
      <Badge variant="success" dot>
        Terminé
      </Badge>
      <Badge variant="neutral" dot>
        En pause
      </Badge>
      <Badge variant="danger" dot>
        Bloqué
      </Badge>
      <Badge variant="outline">Brouillon</Badge>
    </div>
  ),
};
