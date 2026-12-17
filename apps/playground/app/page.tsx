// Server Component: renders library components directly, client ones included.
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from "@vulcan/ui";
import { SignupForm } from "./signup-form";
import { ThemeToggle } from "./theme-toggle";

export default function Page() {
  return (
    <main
      className="page"
      style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "2.5rem" }}
    >
      <header
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.75rem 1.5rem",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 style={{ margin: 0 }}>@vulcan/ui</h1>
        <ThemeToggle />
      </header>

      <section>
        <h6>Styles globaux</h6>
        <h2>Typographie</h2>
        <h3>Titre 3 · Basalte, scorie et pierre ponce</h3>
        <h4>Titre 4 · Cartographier une éruption</h4>
        <h5>Titre 5 · Température de surface</h5>
        <p>
          Le texte courant reste calme pour laisser la couleur aux actions. Un{" "}
          <a href="/projets">lien dans le texte</a> se repère sans casser le rythme de la ligne, et
          le <code>code en ligne</code> garde sa propre texture.
        </p>
      </section>

      <section>
        <h2>Button (rendu serveur)</h2>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button loading>Loading</Button>
        </div>
      </section>

      <section>
        <h2>Input (client)</h2>
        <SignupForm />
      </section>

      <section>
        <h2>Dialog (client, monté depuis un Server Component)</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary">Ouvrir</Button>
          </DialogTrigger>
          <DialogContent title="Supprimer le projet ?" description="Cette action est irréversible.">
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="secondary">Annuler</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button variant="danger">Supprimer</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </section>
    </main>
  );
}
