import type { Meta, StoryObj } from "@storybook/react-vite";
import { SegmentedControl } from "./SegmentedControl";

const meta: Meta<typeof SegmentedControl> = {
  title: "Components/SegmentedControl",
  component: SegmentedControl,
  args: {
    label: "Période",
    defaultValue: "3m",
    options: [
      { value: "4w", label: "4 sem." },
      { value: "3m", label: "3 mois" },
      { value: "1y", label: "1 an" },
      { value: "all", label: "Tout" },
    ],
  },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
};

export default meta;
type Story = StoryObj<typeof SegmentedControl>;

export const Default: Story = {};
export const Small: Story = { args: { size: "sm", hideLabel: true } };
export const FullWidth: Story = { args: { size: "lg", fullWidth: true } };
export const Disabled: Story = { args: { disabled: true } };
