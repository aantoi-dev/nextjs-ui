import type { Meta, StoryObj } from "@storybook/react-vite";
import { StackedBarChart } from "./StackedBarChart";

const meta: Meta<typeof StackedBarChart> = {
  title: "Components/StackedBarChart",
  component: StackedBarChart,
  args: {
    label: "Tonnage par semaine et par groupe musculaire",
    unit: "t",
    categories: Array.from({ length: 6 }, (_, i) => ({
      label: `S${i + 1}`,
      title: `Semaine ${i + 1}`,
    })),
    series: [
      { name: "Jambes", values: [5.2, 5.5, 5.8, 6, 4, 6.2] },
      { name: "Dos", values: [3.4, 3.5, 3.7, 3.8, 2.6, 3.9] },
      { name: "Pectoraux", values: [2, 2.1, 2.2, 2.3, 1.5, 2.3] },
      { name: "Épaules", values: [1, 1, 1.1, 1.1, 0.8, 1.2] },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof StackedBarChart>;

export const Default: Story = {};
export const LastTotal: Story = { args: { showLastTotal: true, inset: { right: 56 } } };
