import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "../Button";
import { Input } from "../Input";
import { EditPanel, EditPanelClose, type EditPanelProps } from "./EditPanel";

const fields = (
  <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
    <h6>Informations</h6>
    <Input label="Nom du projet" name="name" defaultValue="Coulée de Fogo" />
    <Input label="Responsable" name="owner" defaultValue="Léa Bernard" />
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(10rem, 1fr))",
        gap: "1rem",
      }}
    >
      <Input label="Budget" name="budget" defaultValue="36 200 €" hint="Hors taxes" />
      <Input label="Échéance" name="due" type="date" defaultValue="2027-06-30" />
    </div>
    <Input label="Site" name="site" defaultValue="Fogo, Cap-Vert" />
    <Input label="Notes" name="notes" placeholder="Visible par toute l'équipe" />
  </div>
);

/** Full flow: dirty tracking, confirmation and a 1.5 s fake save. */
function Demo(args: EditPanelProps) {
  const [open, setOpen] = useState(args.defaultOpen ?? false);
  const [dirty, setDirty] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setDirty(false);
      setOpen(false);
    }, 1500);
  };

  return (
    <EditPanel
      {...args}
      open={open}
      onOpenChange={setOpen}
      trigger={<Button>Modifier le projet</Button>}
      dirty={dirty}
      submitting={submitting}
      onDiscard={() => {
        setDirty(false);
        setFormKey((key) => key + 1); // reset the fields
      }}
      onSubmit={submit}
      footer={
        <>
          <EditPanelClose asChild>
            <Button variant="secondary">Annuler</Button>
          </EditPanelClose>
          <Button type="submit" loading={submitting}>
            {submitting ? "Enregistrement…" : "Enregistrer"}
          </Button>
        </>
      }
    >
      <div key={formKey} onChange={() => setDirty(true)}>
        {fields}
      </div>
    </EditPanel>
  );
}

/** Opens straight on the unsaved-changes banner by closing once, after mounting. */
function ConfirmingDemo(args: EditPanelProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const timer = setTimeout(() => closeRef.current?.click(), 50);
    return () => clearTimeout(timer);
  }, []);
  return (
    <EditPanel
      {...args}
      footer={
        <>
          <EditPanelClose asChild>
            <Button ref={closeRef} variant="secondary">
              Annuler
            </Button>
          </EditPanelClose>
          <Button>Enregistrer</Button>
        </>
      }
    >
      {fields}
    </EditPanel>
  );
}

const meta = {
  title: "Components/EditPanel",
  component: EditPanel,
  args: {
    eyebrow: "Modifier le projet",
    title: "Coulée de Fogo",
    description: "Mis à jour le 8 déc. 2026 par Léa Bernard",
    size: "md",
  },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
  render: (args) => <Demo {...args} />,
} satisfies Meta<typeof EditPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Edit a field then close to see the confirmation; submit to see the saving state. */
export const Default: Story = {};

export const Open: Story = { args: { defaultOpen: true } };

export const Small: Story = { args: { size: "sm", defaultOpen: true } };

export const Large: Story = { args: { size: "lg", defaultOpen: true } };

export const UnsavedChanges: Story = {
  args: { defaultOpen: true, dirty: true },
  render: (args) => <ConfirmingDemo {...args} />,
};

export const Saving: Story = {
  args: { defaultOpen: true, submitting: true },
  render: (args) => (
    <EditPanel
      {...args}
      footer={
        <>
          <Button variant="secondary">Annuler</Button>
          <Button loading>Enregistrement…</Button>
        </>
      }
    >
      {fields}
    </EditPanel>
  ),
};

export const Phone: Story = {
  args: { defaultOpen: true },
  globals: { viewport: { value: "mobile2", isRotated: false } },
};
