import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState, type FormEvent } from "react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../Button";
import { Input } from "../Input";
import { EditPanel, EditPanelClose, type EditPanelProps } from "./EditPanel";

function Example(props: Partial<EditPanelProps>) {
  return (
    <EditPanel
      trigger={<Button>Modifier</Button>}
      eyebrow="Modifier le projet"
      title="Coulée de Fogo"
      description="Mis à jour le 8 déc. 2026"
      footer={
        <>
          <EditPanelClose asChild>
            <Button variant="secondary">Annuler</Button>
          </EditPanelClose>
          <Button type="submit">Enregistrer</Button>
        </>
      }
      {...props}
    >
      <Input label="Nom" defaultValue="Coulée de Fogo" />
    </EditPanel>
  );
}

/** Tracks dirtiness from the field, like a real form would. */
function DirtyExample(props: Partial<EditPanelProps>) {
  const [dirty, setDirty] = useState(false);
  return (
    <EditPanel
      trigger={<Button>Modifier</Button>}
      title="Coulée de Fogo"
      dirty={dirty}
      footer={
        <EditPanelClose asChild>
          <Button variant="secondary">Annuler</Button>
        </EditPanelClose>
      }
      {...props}
      onDiscard={() => {
        setDirty(false);
        props.onDiscard?.();
      }}
    >
      <Input label="Nom" onChange={() => setDirty(true)} />
    </EditPanel>
  );
}

const openPanel = () => userEvent.click(screen.getByRole("button", { name: "Modifier" }));
const panel = () => screen.queryByRole("dialog");

describe("EditPanel", () => {
  it("opens from the trigger with its title, description and body", async () => {
    render(<Example />);
    expect(panel()).not.toBeInTheDocument();
    await openPanel();
    const dialog = screen.getByRole("dialog", { name: "Coulée de Fogo" });
    expect(dialog).toHaveAccessibleDescription("Mis à jour le 8 déc. 2026");
    expect(screen.getByText("Modifier le projet")).toBeInTheDocument();
    expect(screen.getByLabelText("Nom")).toHaveValue("Coulée de Fogo");
  });

  it("applies the size as a class", async () => {
    render(<Example size="lg" />);
    await openPanel();
    expect(screen.getByRole("dialog").className).toMatch(/lg/);
  });

  it("closes with the close button, EditPanelClose and Escape when clean", async () => {
    const onOpenChange = vi.fn();
    render(<Example onOpenChange={onOpenChange} />);

    await openPanel();
    await userEvent.click(screen.getByRole("button", { name: "Fermer" }));
    expect(panel()).not.toBeInTheDocument();

    await openPanel();
    await userEvent.click(screen.getByRole("button", { name: "Annuler" }));
    expect(panel()).not.toBeInTheDocument();

    await openPanel();
    await userEvent.keyboard("{Escape}");
    expect(panel()).not.toBeInTheDocument();
    expect(onOpenChange.mock.calls).toEqual([[true], [false], [true], [false], [true], [false]]);
  });

  it("asks for confirmation before closing with unsaved changes", async () => {
    const onDiscard = vi.fn();
    render(<DirtyExample onDiscard={onDiscard} />);
    await openPanel();
    await userEvent.type(screen.getByLabelText("Nom"), "x");

    for (const close of [
      () => userEvent.click(screen.getByRole("button", { name: "Fermer" })),
      () => userEvent.click(screen.getByRole("button", { name: "Annuler" })),
      () => userEvent.keyboard("{Escape}"),
    ]) {
      await close();
      expect(panel()).toBeInTheDocument();
      expect(
        screen.getByRole("alertdialog", { name: "Modifications non enregistrées" }),
      ).toHaveAccessibleDescription("Si vous fermez maintenant, vos changements seront perdus.");
      // The banner replaces the footer and focuses "keep editing".
      expect(screen.queryByRole("button", { name: "Annuler" })).not.toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Continuer l'édition" })).toHaveFocus();
      await userEvent.click(screen.getByRole("button", { name: "Continuer l'édition" }));
      expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    }
    expect(onDiscard).not.toHaveBeenCalled();
  });

  it("returns to editing with Escape on the banner", async () => {
    render(<DirtyExample />);
    await openPanel();
    await userEvent.type(screen.getByLabelText("Nom"), "x");
    await userEvent.keyboard("{Escape}");
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    expect(panel()).toBeInTheDocument();
  });

  it("closes and calls onDiscard when leaving without saving", async () => {
    const onDiscard = vi.fn();
    const onOpenChange = vi.fn();
    render(<DirtyExample onDiscard={onDiscard} onOpenChange={onOpenChange} />);
    await openPanel();
    await userEvent.type(screen.getByLabelText("Nom"), "x");
    await userEvent.click(screen.getByRole("button", { name: "Fermer" }));
    await userEvent.click(screen.getByRole("button", { name: "Quitter sans enregistrer" }));
    expect(onDiscard).toHaveBeenCalledOnce();
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(panel()).not.toBeInTheDocument();

    // Reopening starts without the banner.
    await openPanel();
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
  });

  it("locks the panel while submitting", async () => {
    const onOpenChange = vi.fn();
    render(<Example defaultOpen submitting onOpenChange={onOpenChange} />);
    expect(screen.getByRole("dialog")).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("button", { name: "Fermer" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Annuler" })).toBeDisabled();
    expect(screen.getByLabelText("Nom")).toBeDisabled();
    expect(screen.getByRole("status")).toHaveTextContent("Enregistrement en cours…");

    await userEvent.keyboard("{Escape}");
    expect(panel()).toBeInTheDocument();
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("wraps the body and footer in a form when onSubmit is given", async () => {
    const onSubmit = vi.fn((event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      return new FormData(event.currentTarget).get("name");
    });
    render(
      <EditPanel
        defaultOpen
        title="Projet"
        onSubmit={onSubmit}
        footer={<Button type="submit">Enregistrer</Button>}
      >
        <Input label="Nom" name="name" defaultValue="Fogo" />
      </EditPanel>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Enregistrer" }));
    expect(onSubmit).toHaveBeenCalledOnce();
    expect(onSubmit.mock.results[0]?.value).toBe("Fogo");
  });

  it("lets the browser validate the form by default", async () => {
    const onSubmit = vi.fn((event: FormEvent<HTMLFormElement>) => event.preventDefault());
    render(
      <EditPanel
        defaultOpen
        title="Projet"
        onSubmit={onSubmit}
        footer={<Button type="submit">Enregistrer</Button>}
      >
        <Input label="Email" type="email" required />
      </EditPanel>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Enregistrer" }));
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("leaves validation to the caller with noValidate", async () => {
    const onSubmit = vi.fn((event: FormEvent<HTMLFormElement>) => event.preventDefault());
    render(
      <EditPanel
        defaultOpen
        title="Projet"
        onSubmit={onSubmit}
        noValidate
        footer={<Button type="submit">Enregistrer</Button>}
      >
        <Input label="Email" type="email" required />
      </EditPanel>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Enregistrer" }));
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it("works controlled and accepts custom labels", async () => {
    function Controlled() {
      const [open, setOpen] = useState(true);
      return (
        <>
          <span>{open ? "ouvert" : "fermé"}</span>
          <EditPanel open={open} onOpenChange={setOpen} title="Project" labels={{ close: "Close" }}>
            body
          </EditPanel>
        </>
      );
    }
    render(<Controlled />);
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.getByText("fermé")).toBeInTheDocument();
    expect(panel()).not.toBeInTheDocument();
  });
});
