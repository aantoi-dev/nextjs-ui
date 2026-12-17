"use client";

// Columns hold render functions, so the table lives in a client component.
import {
  Badge,
  Button,
  DataTable,
  Input,
  type BadgeVariant,
  type DataTableColumn,
} from "@vulcan/ui";
import { useState, type FormEvent } from "react";

type Status = "En cours" | "Terminé" | "En pause" | "Brouillon";

interface Project {
  id: string;
  name: string;
  owner: string;
  status: Status;
  budget: number;
  updatedAt: Date;
}

const STATUS_VARIANT: Record<Status, BadgeVariant> = {
  "En cours": "accent",
  Terminé: "success",
  "En pause": "neutral",
  Brouillon: "outline",
};

const OWNERS = ["Camille Roux", "Hugo Martin", "Léa Bernard", "Nina Petit"];
const STATUSES: Status[] = ["En cours", "Terminé", "En pause", "Brouillon"];
const NAMES = [
  "Cartographie Etna",
  "Capteurs de fumerolles",
  "Coulée de Fogo",
  "Drone thermique",
  "Échantillons de basalte",
  "Inventaire des cratères",
  "Sismographes Stromboli",
  "Relevés du Piton de la Fournaise",
  "Modèle de panache",
  "Station Hekla",
  "Carottage Santorin",
  "Atlas des laves",
  "Suivi des gaz du Vésuve",
  "Archives du Krakatoa",
  "Thermographie Kilauea",
  "Cendres du Pinatubo",
  "Réseau GPS Merapi",
  "Cartes de risque Teide",
  "Drone de prélèvement",
  "Observatoire Erebus",
  "Base de données des coulées",
  "Mesures de dégazage",
  "Photogrammétrie Nyiragongo",
  "Capteurs infrasons",
];

// Demo data, built deterministically so server and client renders match.
const INITIAL: Project[] = NAMES.map((name, i) => ({
  id: `p${i + 1}`,
  name,
  owner: OWNERS[i % OWNERS.length]!,
  status: STATUSES[(i * 3) % STATUSES.length]!,
  budget: 4_000 + ((i * 7_919) % 46_000),
  updatedAt: new Date(2026, 11, 14 - i),
}));

const euros = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const columns: DataTableColumn<Project>[] = [
  { id: "name", header: "Nom", sortable: true, width: "30%" },
  { id: "owner", header: "Responsable", sortable: true, filter: { type: "select" } },
  {
    id: "status",
    header: "Statut",
    sortable: true,
    filter: { type: "select", options: STATUSES.map((s) => ({ value: s, label: s })) },
    cell: (row) => (
      <Badge variant={STATUS_VARIANT[row.status]} dot={row.status !== "Brouillon"}>
        {row.status}
      </Badge>
    ),
  },
  {
    id: "budget",
    header: "Budget",
    sortable: true,
    align: "end",
    searchable: false,
    cell: (row) => euros.format(row.budget),
  },
  {
    id: "updatedAt",
    header: "Mis à jour",
    sortable: true,
    searchable: false,
    hideOnMobile: true,
    cell: (row) =>
      row.updatedAt.toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
  },
];

function ProjectForm({
  project,
  onSave,
  onCancel,
}: {
  project: Project;
  onSave: (project: Project) => void;
  onCancel: () => void;
}) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onSave({
      ...project,
      name: String(form.get("name")),
      owner: String(form.get("owner")),
      budget: Number(form.get("budget")) || project.budget,
    });
  };

  return (
    <form onSubmit={submit} style={{ display: "grid", gap: "1.25rem" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))",
          gap: "1rem 1.25rem",
        }}
      >
        <Input name="name" label="Nom du projet" defaultValue={project.name} required />
        <Input name="owner" label="Responsable" defaultValue={project.owner} />
        <Input
          name="budget"
          label="Budget (€)"
          type="number"
          inputMode="numeric"
          defaultValue={project.budget}
        />
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Annuler
        </Button>
        <Button type="submit">Enregistrer</Button>
      </div>
    </form>
  );
}

export function ProjectsTable() {
  const [projects, setProjects] = useState(INITIAL);

  return (
    <DataTable
      data={projects}
      columns={columns}
      getRowId={(row) => row.id}
      label="Projets"
      defaultPageSize={10}
      defaultSort={{ columnId: "name", direction: "asc" }}
      selectable
      labels={{ count: (n) => `${n} projet${n > 1 ? "s" : ""}` }}
      bulkActions={({ selectedIds, clearSelection }) => (
        <>
          <Button size="sm" variant="secondary">
            Exporter
          </Button>
          <Button
            size="sm"
            variant="danger"
            onClick={() => {
              setProjects((all) => all.filter((p) => !selectedIds.includes(p.id)));
              clearSelection();
            }}
          >
            Supprimer
          </Button>
        </>
      )}
      renderEditor={(project, { close }) => (
        <ProjectForm
          project={project}
          onCancel={close}
          onSave={(saved) => {
            setProjects((all) => all.map((p) => (p.id === saved.id ? saved : p)));
            close();
          }}
        />
      )}
    />
  );
}
