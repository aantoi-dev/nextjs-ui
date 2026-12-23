import type { Meta, StoryObj } from "@storybook/react-vite";
import { DetailPanes } from ".";

const text = (lines: string[]) => (
  <ol style={{ margin: 0, paddingLeft: "1.25rem", display: "grid", gap: "0.5rem" }}>
    {lines.map((line) => (
      <li key={line}>{line}</li>
    ))}
  </ol>
);

const meta: Meta<typeof DetailPanes> = {
  title: "Components/DetailPanes",
  component: DetailPanes,
  args: {
    label: "Détail du développé couché",
    panes: [
      {
        value: "sets",
        label: "Séries",
        grow: 1.35,
        content: text(["8 × 60 kg, RPE 7,5", "8 × 60 kg, RPE 8", "8 × 60 kg, RPE 8,5"]),
      },
      { value: "history", label: "Historique", content: text(["16 déc. : 8 × 60 kg"]) },
      {
        value: "cues",
        label: "Consignes",
        content: text(["Omoplates serrées", "Coudes à 45°", "Fessiers sur le banc"]),
      },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof DetailPanes>;

/** Wide container: the panes sit side by side. */
export const SideBySide: Story = {
  decorators: [(Story) => <div style={{ maxWidth: "60rem" }}>{Story()}</div>],
};
/** Narrow container: the panes go behind tabs. */
export const Tabs: Story = {
  decorators: [(Story) => <div style={{ maxWidth: "22rem" }}>{Story()}</div>],
};
