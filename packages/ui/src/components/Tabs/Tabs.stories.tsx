import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./Tabs";

const check = (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M3.5 8.5l3 3 6-7"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const meta: Meta<typeof Tabs> = {
  title: "Components/Tabs",
  component: Tabs,
  render: () => (
    <Tabs defaultValue="2">
      <TabsList label="Semaines">
        {Array.from({ length: 8 }, (_, i) => (
          <TabsTrigger key={i} value={String(i + 1)} icon={i === 0 ? check : undefined}>
            Semaine {i + 1}
          </TabsTrigger>
        ))}
      </TabsList>
      {Array.from({ length: 8 }, (_, i) => (
        <TabsContent key={i} value={String(i + 1)} style={{ padding: "1.5rem 0" }}>
          Séances de la semaine {i + 1}.
        </TabsContent>
      ))}
    </Tabs>
  ),
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {};

/** The row scrolls sideways when it does not fit. */
export const Phone: Story = { globals: { viewport: { value: "mobile2", isRotated: false } } };
