import type { Meta, StoryObj } from "@storybook/react-vite";
import { Delta, StatTile } from ".";

const meta: Meta<typeof StatTile> = {
  title: "Components/StatTile",
  component: StatTile,
  args: {
    label: "Tonnage soulevé",
    value: "158",
    unit: "t",
    delta: <Delta value="+14 %" trend="up" sentiment="positive" note="vs 3 mois précédents" />,
  },
  decorators: [(Story) => <div style={{ maxWidth: "17rem" }}>{Story()}</div>],
};

export default meta;
type Story = StoryObj<typeof StatTile>;

export const Default: Story = {};
export const Neutral: Story = {
  args: { label: "RPE moyen", value: "7,9", unit: "/ 10", delta: <Delta value="+0,4" /> },
};
export const Small: Story = { args: { size: "sm" } };
