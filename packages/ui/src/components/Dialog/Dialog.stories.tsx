import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button";
import { Input } from "../Input";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogTrigger } from "./Dialog";

const meta = {
  title: "Components/Dialog",
  component: DialogContent,
  args: {
    title: "Inviter un membre",
    description: "Un email d'invitation lui sera envoyé.",
    size: "md",
  },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
  render: (args) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Ouvrir le dialogue</Button>
      </DialogTrigger>
      <DialogContent {...args}>
        <Input label="Email" placeholder="nom@exemple.fr" />
        <DialogFooter style={{ marginTop: "1.5rem" }}>
          <DialogClose asChild>
            <Button variant="secondary">Annuler</Button>
          </DialogClose>
          <Button>Envoyer</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
} satisfies Meta<typeof DialogContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Small: Story = { args: { size: "sm" } };
