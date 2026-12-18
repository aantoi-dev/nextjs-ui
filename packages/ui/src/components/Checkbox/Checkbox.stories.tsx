import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "./Checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "Components/Checkbox",
  component: Checkbox,
  args: { label: "Prévenir l'équipe", shape: "square", size: "md" },
  argTypes: {
    shape: { control: "inline-radio", options: ["square", "round"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
/** "Done" toggle of a set: round, label for screen readers only, 2.75rem touch area. */
export const RoundIconOnly: Story = {
  args: {
    label: "Série 1 faite",
    hideLabel: true,
    shape: "round",
    size: "lg",
    defaultChecked: true,
  },
};
export const Disabled: Story = { args: { disabled: true, defaultChecked: true } };
