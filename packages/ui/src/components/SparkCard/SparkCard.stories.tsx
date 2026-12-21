import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Delta } from "../StatTile";
import { SparkCard } from "./SparkCard";

const LIFTS = [
  { name: "Squat", value: "112,5", delta: "+15 kg", values: [97.5, 100, 99, 105, 108, 112.5] },
  { name: "Développé couché", value: "81", delta: "+8,5 kg", values: [72.5, 74, 75, 77.5, 79, 81] },
];

function Picker() {
  const [selected, setSelected] = useState("Squat");
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 17.5rem)", gap: "1rem" }}>
      {LIFTS.map((lift) => (
        <SparkCard
          key={lift.name}
          title={lift.name}
          value={lift.value}
          unit="kg"
          delta={<Delta value={lift.delta} trend="up" sentiment="positive" />}
          values={lift.values}
          selected={selected === lift.name}
          onClick={() => setSelected(lift.name)}
        />
      ))}
    </div>
  );
}

const meta: Meta<typeof SparkCard> = { title: "Components/SparkCard", component: SparkCard };

export default meta;
type Story = StoryObj<typeof SparkCard>;

export const Default: Story = { render: () => <Picker /> };
