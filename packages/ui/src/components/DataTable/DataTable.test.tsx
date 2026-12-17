import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DataTable } from "./DataTable";
import type { DataTableColumn } from "./types";

interface Project {
  id: string;
  name: string;
  owner: string;
  budget: number;
}

const data: Project[] = Array.from({ length: 12 }, (_, i) => ({
  id: `p${i + 1}`,
  name: `Projet ${String(i + 1).padStart(2, "0")}`,
  owner: i % 2 ? "Léa" : "Hugo",
  budget: (i + 1) * 1000,
}));

const columns: DataTableColumn<Project>[] = [
  { id: "name", header: "Nom", sortable: true },
  { id: "owner", header: "Responsable", filter: { type: "select" } },
  { id: "budget", header: "Budget", sortable: true, align: "end" },
];

const getRowId = (row: Project) => row.id;

/** The desktop table (the phone cards are rendered too and hidden by CSS). */
const table = () => screen.getByRole("table", { name: "Projets" });
const bodyRowNames = () =>
  within(table())
    .getAllByRole("rowheader")
    .map((cell) => cell.textContent);

describe("DataTable", () => {
  it("renders headers, the first page and the range", () => {
    render(
      <DataTable data={data} columns={columns} getRowId={getRowId} label="Projets" pageSize={5} />,
    );
    expect(within(table()).getByRole("columnheader", { name: /Nom/ })).toBeInTheDocument();
    expect(bodyRowNames()).toEqual([
      "Projet 01",
      "Projet 02",
      "Projet 03",
      "Projet 04",
      "Projet 05",
    ]);
    expect(screen.getByText("1–5 sur 12")).toBeInTheDocument();
    expect(screen.getByText("12 lignes")).toBeInTheDocument();
  });

  it("formats numbers with the locale", () => {
    render(
      <DataTable data={data.slice(0, 1)} columns={columns} getRowId={getRowId} label="Projets" />,
    );
    expect(within(table()).getByText(/^1\s000$/)).toBeInTheDocument();
  });

  it("sorts when a header is clicked: ascending, descending, none", async () => {
    const user = userEvent.setup();
    render(<DataTable data={data} columns={columns} getRowId={getRowId} label="Projets" />);
    const budget = within(table()).getByRole("button", { name: /Budget/ });

    await user.click(budget);
    expect(within(table()).getByRole("columnheader", { name: /Budget/ })).toHaveAttribute(
      "aria-sort",
      "ascending",
    );
    await user.click(budget);
    expect(bodyRowNames()[0]).toBe("Projet 12");
    await user.click(budget);
    expect(within(table()).getByRole("columnheader", { name: /Budget/ })).not.toHaveAttribute(
      "aria-sort",
    );
    expect(bodyRowNames()[0]).toBe("Projet 01");
  });

  it("searches and goes back to page 1", async () => {
    const user = userEvent.setup();
    render(
      <DataTable data={data} columns={columns} getRowId={getRowId} label="Projets" pageSize={5} />,
    );
    await user.click(screen.getByRole("button", { name: "Page suivante" }));
    expect(bodyRowNames()[0]).toBe("Projet 06");

    await user.type(screen.getByRole("searchbox", { name: "Rechercher" }), "projet 1");
    expect(bodyRowNames()).toEqual(["Projet 10", "Projet 11", "Projet 12"]);
    expect(screen.getByText("1–3 sur 3")).toBeInTheDocument();
  });

  it("shows the empty message", async () => {
    const user = userEvent.setup();
    render(<DataTable data={data} columns={columns} getRowId={getRowId} label="Projets" />);
    await user.type(screen.getByRole("searchbox"), "introuvable");
    expect(within(table()).getByText("Aucun résultat")).toBeInTheDocument();
  });

  it("filters with a select filter and clears filters", async () => {
    const user = userEvent.setup();
    render(
      <DataTable data={data} columns={columns} getRowId={getRowId} label="Projets" pageSize={20} />,
    );
    await user.click(screen.getByRole("button", { name: "Responsable" }));
    await user.click(await screen.findByRole("menuitemcheckbox", { name: "Léa" }));
    await user.keyboard("{Escape}");

    expect(bodyRowNames()).toHaveLength(6);
    expect(screen.getByRole("button", { name: /Responsable : Léa/ })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Effacer les filtres" }));
    expect(bodyRowNames()).toHaveLength(12);
  });

  it("paginates and changes the page size", async () => {
    const user = userEvent.setup();
    render(<DataTable data={data} columns={columns} getRowId={getRowId} label="Projets" />);
    expect(screen.getByRole("button", { name: "Page précédente" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Page 2" }));
    expect(bodyRowNames()).toEqual(["Projet 11", "Projet 12"]);
    expect(screen.getByRole("button", { name: "Page 2" })).toHaveAttribute("aria-current", "page");

    await user.selectOptions(screen.getByRole("combobox", { name: "Lignes par page" }), "25");
    expect(bodyRowNames()).toHaveLength(12);
  });

  it("selects rows, selects the page, and shows bulk actions", async () => {
    const user = userEvent.setup();
    const onSelectionChange = vi.fn();
    render(
      <DataTable
        data={data}
        columns={columns}
        getRowId={getRowId}
        label="Projets"
        pageSize={5}
        selectable
        onSelectionChange={onSelectionChange}
        bulkActions={({ selectedIds, clearSelection }) => (
          <button type="button" onClick={clearSelection}>
            Archiver {selectedIds.length}
          </button>
        )}
      />,
    );
    const rowBoxes = within(table()).getAllByRole("checkbox", { name: "Sélectionner la ligne" });
    await user.click(rowBoxes[1]!);
    expect(onSelectionChange).toHaveBeenLastCalledWith(["p2"]);
    expect(screen.getByRole("region", { name: "1 sélectionné" })).toBeInTheDocument();

    const all = within(table()).getByRole("checkbox", { name: "Tout sélectionner" });
    expect((all as HTMLInputElement).indeterminate).toBe(true);
    await user.click(all);
    expect(onSelectionChange).toHaveBeenLastCalledWith(["p2", "p1", "p3", "p4", "p5"]);
    expect(all).toBeChecked();

    await user.click(screen.getByRole("button", { name: "Archiver 5" }));
    expect(screen.queryByRole("region", { name: /sélectionné/ })).not.toBeInTheDocument();
  });

  it("opens one editor at a time under the clicked row", async () => {
    const user = userEvent.setup();
    render(
      <DataTable
        data={data}
        columns={columns}
        getRowId={getRowId}
        label="Projets"
        selectable
        renderEditor={(row, { close }) => (
          <form>
            <p>Édition de {row.name}</p>
            <button type="button" onClick={close}>
              Annuler
            </button>
          </form>
        )}
      />,
    );
    await user.click(within(table()).getByText("Projet 02"));
    expect(screen.getByText("Édition de Projet 02")).toBeInTheDocument();
    expect(within(table()).getAllByRole("button", { name: "Ouvrir" })[1]).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    // Clicking the checkbox does not open the editor
    await user.click(
      within(table()).getAllByRole("checkbox", { name: "Sélectionner la ligne" })[3]!,
    );
    expect(screen.queryByText("Édition de Projet 04")).not.toBeInTheDocument();

    await user.click(within(table()).getAllByRole("button", { name: "Ouvrir" })[2]!);
    expect(screen.queryByText("Édition de Projet 02")).not.toBeInTheDocument();
    expect(screen.getByText("Édition de Projet 03")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Annuler" }));
    expect(screen.queryByText(/Édition de/)).not.toBeInTheDocument();
  });

  it("opens the editor as a full-screen panel on phones", async () => {
    const listeners = new Set<() => void>();
    const matchMedia = vi.fn((query: string) => ({
      matches: query.includes("max-width"),
      media: query,
      addEventListener: (_: string, cb: () => void) => listeners.add(cb),
      removeEventListener: (_: string, cb: () => void) => listeners.delete(cb),
    }));
    vi.stubGlobal("matchMedia", matchMedia);
    try {
      const user = userEvent.setup();
      render(
        <DataTable
          data={data}
          columns={columns}
          getRowId={getRowId}
          label="Projets"
          renderEditor={(row) => <p>Édition de {row.name}</p>}
        />,
      );
      const cards = screen.getByRole("list", { name: "Projets" });
      await user.click(within(cards).getByRole("button", { name: /Projet 03/ }));

      const panel = await screen.findByRole("dialog", { name: "Projet 03" });
      expect(within(panel).getByText("Édition de Projet 03")).toBeInTheDocument();
      // Not rendered a second time under the table row
      expect(screen.getAllByText("Édition de Projet 03")).toHaveLength(1);

      await user.click(within(panel).getByRole("button", { name: "Fermer" }));
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    } finally {
      vi.unstubAllGlobals();
      act(() => listeners.forEach((cb) => cb()));
    }
  });

  it("server mode: shows data as given and reports one query per action", async () => {
    const user = userEvent.setup();
    const onQueryChange = vi.fn();
    const onPageChange = vi.fn();
    render(
      <DataTable
        manual
        data={data.slice(5, 10)}
        rowCount={42}
        columns={columns}
        getRowId={getRowId}
        label="Projets"
        page={2}
        pageSize={5}
        sort={{ columnId: "budget", direction: "desc" }}
        onQueryChange={onQueryChange}
        onPageChange={onPageChange}
      />,
    );
    // Rows are not re-sorted or sliced
    expect(bodyRowNames()).toEqual([
      "Projet 06",
      "Projet 07",
      "Projet 08",
      "Projet 09",
      "Projet 10",
    ]);
    expect(screen.getByText("6–10 sur 42")).toBeInTheDocument();
    expect(screen.getByText("42 lignes")).toBeInTheDocument();

    await user.type(screen.getByRole("searchbox"), "x");
    expect(onQueryChange).toHaveBeenLastCalledWith({
      search: "x",
      filters: {},
      sort: { columnId: "budget", direction: "desc" },
      page: 1,
      pageSize: 5,
    });
    expect(onPageChange).toHaveBeenLastCalledWith(1);

    await user.click(screen.getByRole("button", { name: "Page 3" }));
    expect(onQueryChange).toHaveBeenLastCalledWith(expect.objectContaining({ page: 3 }));
  });
});
