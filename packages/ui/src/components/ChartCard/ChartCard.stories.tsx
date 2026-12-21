import type { Meta, StoryObj } from "@storybook/react-vite";
import { Callout } from "../Callout";
import { ChartLegend } from "../ChartLegend";
import { StackedBarChart } from "../StackedBarChart";
import { ChartCard } from "./ChartCard";

const series = [
  { name: "Jambes", values: [5.2, 5.5, 5.8, 6] },
  { name: "Dos", values: [3.4, 3.5, 3.7, 3.8] },
];

const meta: Meta<typeof ChartCard> = {
  title: "Components/ChartCard",
  component: ChartCard,
  args: {
    title: "Tonnage par semaine",
    description: "Séries × reps × charge",
    actions: <ChartLegend items={series.map((s) => ({ label: s.name }))} />,
    footer: (
      <Callout tone="warning" title="Fatigue en hausse.">
        Une semaine plus légère aiderait à récupérer.
      </Callout>
    ),
    children: (
      <StackedBarChart
        label="Tonnage par semaine"
        unit="t"
        categories={["S1", "S2", "S3", "S4"].map((label) => ({ label }))}
        series={series}
      />
    ),
  },
};

export default meta;
type Story = StoryObj<typeof ChartCard>;

export const Default: Story = {};
