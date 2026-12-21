import type { Meta, StoryObj } from "@storybook/react-vite";
import { Sparkline } from "./Sparkline";

const meta: Meta<typeof Sparkline> = {
  title: "Components/Sparkline",
  component: Sparkline,
  args: { values: [97.5, 100, 99, 102.5, 101, 105, 104, 108, 107, 112.5] },
};

export default meta;
type Story = StoryObj<typeof Sparkline>;

export const Default: Story = {};
export const WithoutMark: Story = { args: { markLast: false } };
