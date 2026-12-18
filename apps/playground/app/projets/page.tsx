import { ProjectsTable } from "./projects-table";

export default function Page() {
  return (
    <main className="page">
      <h6>Gestion</h6>
      <h1>Projets</h1>
      <p style={{ color: "var(--vulcan-color-fg-muted)", marginBottom: "1.5rem" }}>
        Démonstration du DataTable (recherche, filtres, tri, pagination, sélection, édition) et du
        panneau d’édition (bouton « Nouveau projet »).
      </p>
      <ProjectsTable />
    </main>
  );
}
