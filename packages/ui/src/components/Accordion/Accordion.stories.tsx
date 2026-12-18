import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../Badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./Accordion";

const sessions = [
  {
    id: "a",
    title: "Bas du corps",
    day: "Lundi",
    badge: (
      <Badge variant="success" dot>
        Validée
      </Badge>
    ),
  },
  {
    id: "b",
    title: "Haut du corps",
    day: "Mercredi",
    badge: (
      <Badge variant="accent" dot>
        En cours
      </Badge>
    ),
  },
  { id: "c", title: "Full body", day: "Vendredi", badge: <Badge variant="outline">À faire</Badge> },
];

const meta: Meta<typeof Accordion> = {
  title: "Components/Accordion",
  component: Accordion,
  args: { defaultValue: "b" },
  render: (args) => (
    <Accordion {...args} style={{ maxWidth: "40rem" }}>
      {sessions.map((s) => (
        <AccordionItem key={s.id} value={s.id}>
          <AccordionTrigger end={s.badge}>
            <span style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "0.75rem", color: "var(--vulcan-color-fg-subtle)" }}>
                {s.day}
              </span>
              <span style={{ fontWeight: 600 }}>{s.title}</span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            <p style={{ margin: 0, padding: "1rem 1.25rem" }}>
              Exercices de la séance « {s.title} ».
            </p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  ),
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const Default: Story = {};
export const AllClosed: Story = { args: { defaultValue: "" } };
