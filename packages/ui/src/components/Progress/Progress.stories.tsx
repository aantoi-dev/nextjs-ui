import type { Meta, StoryObj } from "@storybook/react-vite";
import { Progress } from "./Progress";

const meta: Meta<typeof Progress> = {
  title: "Components/Progress",
  component: Progress,
  args: { label: "Séries faites", value: 2, max: 5, size: "md" },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md"] } },
  decorators: [(Story) => <div style={{ maxWidth: "20rem" }}>{Story()}</div>],
};

export default meta;
type Story = StoryObj<typeof Progress>;

export const Default: Story = {};
export const Complete: Story = { args: { value: 5 } };
export const Empty: Story = { args: { value: 0 } };
