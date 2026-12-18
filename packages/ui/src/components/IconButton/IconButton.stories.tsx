import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconButton } from "./IconButton";

const arrow = (d: string) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d={d}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const left = arrow("M10 3.5L5.5 8l4.5 4.5");
const right = arrow("M6 3.5L10.5 8 6 12.5");

const meta: Meta<typeof IconButton> = {
  title: "Components/IconButton",
  component: IconButton,
  args: { label: "Suivant", icon: right, variant: "secondary", size: "md" },
  argTypes: {
    variant: { control: "inline-radio", options: ["ghost", "secondary", "overlay"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
};

export default meta;
type Story = StoryObj<typeof IconButton>;

export const Default: Story = {};

/** On a photo: previous / next arrows, disabled at the ends of a list. */
export const Overlay: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        padding: "1.5rem",
        borderRadius: "0.75rem",
        background: "linear-gradient(135deg, #4a1d0c, #a8400f)",
      }}
    >
      <IconButton variant="overlay" size="lg" label="Précédent" icon={left} disabled />
      <IconButton variant="overlay" size="lg" label="Suivant" icon={right} />
    </div>
  ),
};
