import type { Meta, StoryObj } from "@storybook/react-vite";
import { Callout } from "./Callout";

const meta: Meta<typeof Callout> = {
  title: "Components/Callout",
  component: Callout,
  args: { title: "À savoir.", children: "Une semaine plus légère aiderait à récupérer." },
};

export default meta;
type Story = StoryObj<typeof Callout>;

export const Info: Story = {};
export const Success: Story = { args: { tone: "success" } };
export const Warning: Story = { args: { tone: "warning" } };
export const Danger: Story = { args: { tone: "danger" } };
