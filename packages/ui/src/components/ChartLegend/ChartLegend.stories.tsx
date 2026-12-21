import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChartLegend } from "./ChartLegend";

const meta: Meta<typeof ChartLegend> = {
  title: "Components/ChartLegend",
  component: ChartLegend,
  args: {
    items: [{ label: "Jambes" }, { label: "Dos" }, { label: "Pectoraux" }, { label: "Épaules" }],
  },
};

export default meta;
type Story = StoryObj<typeof ChartLegend>;

export const Default: Story = {};
export const Shapes: Story = {
  args: {
    items: (["square", "diamond", "dot", "line", "dashed"] as const).map((shape) => ({
      label: shape,
      shape,
      color: "var(--vulcan-color-accent)",
    })),
  },
};
