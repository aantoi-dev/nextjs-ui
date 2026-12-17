import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./Input";

const meta = {
  title: "Components/Input",
  component: Input,
  args: { label: "Adresse email", placeholder: "nom@exemple.fr" },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
  decorators: [(Story) => <div style={{ maxWidth: "22.5rem" }}>{Story()}</div>],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithHint: Story = { args: { hint: "Nous ne la partagerons jamais." } };
export const WithError: Story = { args: { error: "Adresse invalide", defaultValue: "nom@" } };
export const Required: Story = { args: { required: true } };
export const Disabled: Story = { args: { disabled: true } };
