import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProgressRing } from ".";

const meta: Meta<typeof ProgressRing> = {
  title: "Components/ProgressRing",
  component: ProgressRing,
  args: { value: 2, max: 4, label: "2 séries sur 4" },
};

export default meta;
type Story = StoryObj<typeof ProgressRing>;

export const Default: Story = {};
export const NotStarted: Story = { args: { value: 0, label: "0 série sur 4" } };
export const Complete: Story = { args: { value: 4, label: "Validé" } };
export const Small: Story = { args: { size: "sm" } };
