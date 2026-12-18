import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button";
import { IconButton } from "../IconButton";
import { Progress } from "../Progress";
import { HeroBanner, HeroBannerChip } from "./HeroBanner";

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

const meta: Meta<typeof HeroBanner> = {
  title: "Components/HeroBanner",
  component: HeroBanner,
  parameters: { layout: "fullscreen" },
  args: {
    eyebrow: "Programme force",
    title: "Force fondamentale",
    description:
      "Construire une base solide sur les grands mouvements polyarticulaires, avec une charge qui progresse chaque semaine.",
    meta: (
      <>
        <HeroBannerChip>Intermédiaire</HeroBannerChip>
        <HeroBannerChip>8 semaines</HeroBannerChip>
        <HeroBannerChip>3 séances / semaine</HeroBannerChip>
      </>
    ),
  },
};

export default meta;
type Story = StoryObj<typeof HeroBanner>;

/** Without a photo the banner falls back to a lava gradient. */
export const Default: Story = {};

export const WithArrowsAndAside: Story = {
  args: {
    previous: <IconButton variant="overlay" size="lg" label="Programme précédent" icon={left} />,
    next: <IconButton variant="overlay" size="lg" label="Programme suivant" icon={right} />,
    aside: (
      <>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8125rem" }}>
            <span style={{ color: "var(--vulcan-color-fg-muted)" }}>Progression</span>
            <span>4 / 24 séances</span>
          </div>
          <Progress label="Séances validées" value={4} max={24} />
        </div>
        <Button size="lg" fullWidth>
          Reprendre la séance B
        </Button>
      </>
    ),
  },
};

export const Phone: Story = {
  ...WithArrowsAndAside,
  globals: { viewport: { value: "mobile2", isRotated: false } },
};
