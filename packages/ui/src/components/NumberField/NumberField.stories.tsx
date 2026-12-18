import type { Meta, StoryObj } from "@storybook/react-vite";
import { NumberField } from "./NumberField";

const meta: Meta<typeof NumberField> = {
  title: "Components/NumberField",
  component: NumberField,
  args: { label: "Poids", suffix: "kg", placeholder: "60", size: "md" },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
  decorators: [(Story) => <div style={{ width: "8rem" }}>{Story()}</div>],
};

export default meta;
type Story = StoryObj<typeof NumberField>;

/** Empty: the target shows as a grey placeholder. */
export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: "62,5" } };
export const Duration: Story = { args: { label: "Durée", suffix: "s", placeholder: "45" } };
export const Disabled: Story = { args: { disabled: true } };
