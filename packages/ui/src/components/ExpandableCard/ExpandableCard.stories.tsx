import type { Meta, StoryObj } from "@storybook/react-vite";
import { DetailPanes } from "../DetailPanes";
import { ProgressRing } from "../ProgressRing";
import { Sparkline } from "../Sparkline";
import { ExpandableCard, ExpandableCardGroup } from ".";

const exercises = [
  { name: "Développé couché", target: "4 × 8 · 60 kg", done: 4, sets: 4, last: "8 × 57,5 kg" },
  { name: "Rowing barre", target: "4 × 8 · 50 kg", done: 2, sets: 4, last: "8 × 47,5 kg" },
  { name: "Développé militaire", target: "3 × 10 · 30 kg", done: 0, sets: 3, last: "10 × 30 kg" },
  { name: "Tractions", target: "3 × max · poids du corps", done: 0, sets: 3, last: "8 reps" },
  { name: "Gainage", target: "3 × 45 s", done: 0, sets: 3, last: "45 s" },
];
const trend = [55, 56.5, 58, 57.5, 60, 63.5, 66.5];

const summary = (last: string) => (
  <>
    <span style={{ display: "flex", flexDirection: "column", fontSize: "0.8125rem" }}>
      <span style={{ color: "var(--vulcan-color-fg-subtle)" }}>Dernière fois</span>
      <span style={{ fontFamily: "var(--vulcan-font-mono)" }}>{last}</span>
    </span>
    <Sparkline values={trend} style={{ color: "var(--vulcan-color-fg-subtle)" }} />
  </>
);

const meta: Meta<typeof ExpandableCardGroup> = {
  title: "Components/ExpandableCard",
  component: ExpandableCardGroup,
  args: { defaultValue: "Rowing barre" },
  render: (args) => (
    <ExpandableCardGroup {...args}>
      {exercises.map((e) => (
        <ExpandableCard
          key={e.name}
          value={e.name}
          title={e.name}
          description={e.target}
          start={
            <ProgressRing
              value={e.done}
              max={e.sets}
              label={e.done === e.sets ? "Validé" : `${e.done} séries sur ${e.sets}`}
            />
          }
          summary={summary(e.last)}
        >
          <DetailPanes
            label={`Détail, ${e.name}`}
            panes={[
              { value: "sets", label: "Séries", grow: 1.35, content: <p>Saisie des séries.</p> },
              { value: "history", label: "Historique", content: <p>Dernière fois : {e.last}</p> },
              { value: "cues", label: "Consignes", content: <p>Dos plat, gestes contrôlés.</p> },
            ]}
          />
        </ExpandableCard>
      ))}
    </ExpandableCardGroup>
  ),
};

export default meta;
type Story = StoryObj<typeof ExpandableCardGroup>;

/** Grid: the open card takes the whole row. */
export const Grid: Story = {};
export const AllClosed: Story = { args: { defaultValue: "" } };
/** Phone width: one column, the detail behind tabs. */
export const Phone: Story = {
  decorators: [(Story) => <div style={{ maxWidth: "22rem" }}>{Story()}</div>],
};
