import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { Badge, type BadgeVariant } from "../Badge";
import { Button } from "../Button";
import { Input } from "../Input";
import { DataTable, type DataTableQuery } from "./DataTable";
import { processRows } from "./rows";
import type { DataTableColumn } from "./types";

type Status = "En cours" | "Terminé" | "En pause" | "Brouillon";

interface Project {
  id: string;
  name: string;
  owner: string;
  status: Status;
  budget: number;
}

const STATUS_VARIANT: Record<Status, BadgeVariant> = {
  "En cours": "accent",
  Terminé: "success",
  "En pause": "neutral",
  Brouillon: "outline",
};
const STATUSES = Object.keys(STATUS_VARIANT) as Status[];
const OWNERS = ["Camille Roux", "Hugo Martin", "Léa Bernard", "Nina Petit"];
const NAMES = [
  "Cartographie Etna",
  "Capteurs de fumerolles",
  "Coulée de Fogo",
  "Drone thermique",
  "Échantillons de basalte",
  "Inventaire des cratères",
  "Sismographes Stromboli",
  "Station Hekla",
  "Carottage Santorin",
  "Atlas des laves",
  "Thermographie Kilauea",
  "Réseau GPS Merapi",
  "Observatoire Erebus",
  "Capteurs infrasons",
];

const projects: Project[] = NAMES.map((name, i) => ({
  id: `p${i + 1}`,
  name,
  owner: OWNERS[i % OWNERS.length]!,
  status: STATUSES[(i * 3) % STATUSES.length]!,
  budget: 4_000 + ((i * 7_919) % 46_000),
}));

const euros = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const columns: DataTableColumn<Project>[] = [
  { id: "name", header: "Nom", sortable: true, width: "32%" },
  { id: "owner", header: "Responsable", sortable: true, filter: { type: "select" } },
  {
    id: "status",
    header: "Statut",
    sortable: true,
    filter: { type: "select" },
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
];

const meta: Meta<typeof DataTable<Project>> = {
  title: "Components/DataTable",
  component: DataTable,
  parameters: { layout: "padded" },
  args: {
    data: projects,
    columns,
    getRowId: (row: Project) => row.id,
    label: "Projets",
    defaultPageSize: 5,
    pageSizeOptions: [5, 10, 25],
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {};

export const SelectionAndEditor: Story = {
  name: "Selection, bulk actions and editor",
  args: {
    selectable: true,
    defaultSort: { columnId: "name", direction: "asc" },
    bulkActions: ({ clearSelection }) => (
      <>
        <Button size="sm" variant="secondary">
          Exporter
        </Button>
        <Button size="sm" variant="danger" onClick={clearSelection}>
          Supprimer
        </Button>
      </>
    ),
    renderEditor: (row, { close }) => (
      <form
        onSubmit={(event) => {
          event.preventDefault();
          close();
        }}
        style={{ display: "grid", gap: "1rem" }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))",
            gap: "1rem",
          }}
        >
          <Input label="Nom du projet" defaultValue={row.name} />
          <Input label="Responsable" defaultValue={row.owner} />
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
          <Button type="button" variant="secondary" onClick={close}>
            Annuler
          </Button>
          <Button type="submit">Enregistrer</Button>
        </div>
      </form>
    ),
  },
};

export const Phone: Story = {
  ...SelectionAndEditor,
  globals: { viewport: { value: "mobile2", isRotated: false } },
};

export const Empty: Story = {
  args: { data: [] },
};

/** Server mode, simulated: the "server" answers each query after a short delay. */
export const ServerMode: Story = {
  render: function ServerModeStory(args) {
    const [query, setQuery] = useState<DataTableQuery>({
      search: "",
      filters: {},
      sort: null,
      page: 1,
      pageSize: 5,
    });
    const [result, setResult] = useState({ rows: projects.slice(0, 5), total: projects.length });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
      setLoading(true);
      const timer = setTimeout(() => {
        const all = processRows(projects, columns, { ...query, locale: "fr-FR" });
        const start = (query.page - 1) * query.pageSize;
        setResult({ rows: all.slice(start, start + query.pageSize), total: all.length });
        setLoading(false);
      }, 400);
      return () => clearTimeout(timer);
    }, [query]);

    return (
      <DataTable
        {...args}
        manual
        data={result.rows}
        rowCount={result.total}
        loading={loading}
        search={query.search}
        filters={query.filters}
        sort={query.sort}
        page={query.page}
        pageSize={query.pageSize}
        onQueryChange={setQuery}
        columns={columns.map((column) =>
          column.filter?.type === "select" && column.id === "status"
            ? {
                ...column,
                filter: { type: "select", options: STATUSES.map((s) => ({ value: s, label: s })) },
              }
            : column,
        )}
      />
    );
  },
};
