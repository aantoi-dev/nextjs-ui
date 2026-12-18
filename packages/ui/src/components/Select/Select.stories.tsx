import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select } from "./Select";

const rpe = [
  ["10", "Échec, aucune rep en réserve"],
  ["9.5", "Peut-être 1 rep"],
  ["9", "1 rep en réserve"],
  ["8.5", "1 à 2 reps"],
  ["8", "2 reps en réserve"],
  ["7.5", "2 à 3 reps"],
  ["7", "3 reps en réserve"],
  ["6.5", "3 à 4 reps"],
  ["6", "4 reps ou plus"],
].map(([value, description]) => ({ value: value!, label: value!.replace(".", ","), description }));

const meta: Meta<typeof Select> = {
  title: "Components/Select",
  component: Select,
  args: {
    label: "RPE",
    options: rpe,
    placeholder: "8",
    menuTitle: "Effort perçu",
    menuHint: "cible 8",
    mono: true,
    size: "md",
  },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
  decorators: [(Story) => <div style={{ width: "6rem" }}>{Story()}</div>],
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {};
export const Chosen: Story = { args: { defaultValue: "8.5" } };
export const Text: Story = {
  args: {
    label: "Statut",
    mono: false,
    placeholder: "Choisir…",
    menuTitle: undefined,
    menuHint: undefined,
    options: [
      { value: "todo", label: "À faire" },
      { value: "doing", label: "En cours" },
      { value: "done", label: "Terminé" },
    ],
  },
  decorators: [(Story) => <div style={{ width: "12rem" }}>{Story()}</div>],
};
