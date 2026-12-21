import type { Meta, StoryObj } from "@storybook/react-vite";
import { LineChart, type LineChartDatum } from "./LineChart";

const RECORDS = new Set([1, 3, 6, 9, 11]);
const data: LineChartDatum[] = [
  97.5, 100, 99, 102.5, 101, 101, 105, 104, 103.5, 108, 107, 112.5,
].map((value, i) => ({
  label: `S${i + 1}`,
  title: `Semaine ${i + 1}`,
  value,
  tone: RECORDS.has(i) ? "highlight" : "default",
}));

const meta: Meta<typeof LineChart> = {
  title: "Components/LineChart",
  component: LineChart,
  args: { label: "1RM estimé du squat", data, unit: "kg" },
};

export default meta;
type Story = StoryObj<typeof LineChart>;

export const Default: Story = { args: { endLabel: { caption: "Record" } } };
export const TargetBand: Story = {
  args: {
    label: "RPE moyen",
    unit: undefined,
    height: "11rem",
    area: false,
    showPoints: true,
    domain: [6, 10],
    ticks: [6, 7, 8, 9, 10],
    band: { from: 7, to: 8.5 },
    references: [{ value: 8.5, label: "8,5" }],
    inset: { right: 48 },
    data: [7.4, 7.6, 7.8, 6.8, 8.1, 8.6, 8.9].map((value, i) => ({
      label: `S${i + 1}`,
      value,
      tone: value > 8.5 ? "warning" : "default",
    })),
  },
};
