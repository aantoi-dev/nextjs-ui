import { describe, expect, it } from "vitest";
import { distinctOptions, nextSort, normalizeText, pageItems, processRows } from "./rows";
import type { DataTableColumn } from "./types";

interface Project {
  name: string;
  owner: string;
  budget: number | null;
  updated: Date;
}

const data: Project[] = [
  { name: "Coulée de Fogo", owner: "Léa", budget: 36200, updated: new Date(2026, 11, 8) },
  { name: "Cartographie Etna", owner: "Camille", budget: 48000, updated: new Date(2026, 11, 12) },
  { name: "Drone thermique", owner: "Nina", budget: null, updated: new Date(2026, 11, 2) },
  { name: "Échantillons", owner: "Camille", budget: 4300, updated: new Date(2026, 10, 28) },
];

const columns: DataTableColumn<Project>[] = [
  { id: "name", header: "Nom", sortable: true },
  { id: "owner", header: "Responsable", filter: { type: "select" } },
  { id: "budget", header: "Budget", sortable: true, searchable: false },
  { id: "updated", header: "Mis à jour", sortable: true },
];

const base = { search: "", filters: {}, sort: null, locale: "fr-FR" };
const names = (rows: Project[]) => rows.map((row) => row.name);

describe("processRows", () => {
  it("keeps the original order without sort, search or filters", () => {
    expect(names(processRows(data, columns, base))).toEqual(names(data));
  });

  it("searches every searchable column, ignoring case and accents", () => {
    expect(names(processRows(data, columns, { ...base, search: "echan" }))).toEqual([
      "Échantillons",
    ]);
    expect(names(processRows(data, columns, { ...base, search: "camille" }))).toEqual([
      "Cartographie Etna",
      "Échantillons",
    ]);
    // budget is not searchable
    expect(processRows(data, columns, { ...base, search: "4300" })).toEqual([]);
  });

  it("applies select and text filters", () => {
    expect(
      names(processRows(data, columns, { ...base, filters: { owner: ["Léa", "Nina"] } })),
    ).toEqual(["Coulée de Fogo", "Drone thermique"]);
    expect(names(processRows(data, columns, { ...base, filters: { owner: [] } }))).toHaveLength(4);

    const textColumns: DataTableColumn<Project>[] = [
      { id: "name", header: "Nom", filter: { type: "text" } },
    ];
    expect(
      names(processRows(data, textColumns, { ...base, filters: { name: "  coulee " } })),
    ).toEqual(["Coulée de Fogo"]);
  });

  it("sorts strings, numbers and dates both ways, empty values last", () => {
    const sortBy = (columnId: string, direction: "asc" | "desc") =>
      names(processRows(data, columns, { ...base, sort: { columnId, direction } }));

    expect(sortBy("name", "asc")).toEqual([
      "Cartographie Etna",
      "Coulée de Fogo",
      "Drone thermique",
      "Échantillons",
    ]);
    expect(sortBy("budget", "asc")).toEqual([
      "Échantillons",
      "Coulée de Fogo",
      "Cartographie Etna",
      "Drone thermique",
    ]);
    expect(sortBy("budget", "desc")).toEqual([
      "Cartographie Etna",
      "Coulée de Fogo",
      "Échantillons",
      "Drone thermique",
    ]);
    expect(sortBy("updated", "desc")[0]).toBe("Cartographie Etna");
  });

  it("uses a column's compare function", () => {
    const byLength: DataTableColumn<Project>[] = [
      { id: "name", header: "Nom", compare: (a, b) => a.name.length - b.name.length },
    ];
    const rows = processRows(data, byLength, {
      ...base,
      sort: { columnId: "name", direction: "asc" },
    });
    expect(rows[0]?.name).toBe("Échantillons");
  });
});

describe("helpers", () => {
  it("normalizeText strips accents and case", () => {
    expect(normalizeText("Éruption ÀÇ")).toBe("eruption ac");
  });

  it("distinctOptions lists sorted unique values", () => {
    expect(distinctOptions(data, columns[1]!, "fr-FR").map((o) => o.value)).toEqual([
      "Camille",
      "Léa",
      "Nina",
    ]);
  });

  it("nextSort cycles ascending, descending, none", () => {
    expect(nextSort(null, "name")).toEqual({ columnId: "name", direction: "asc" });
    expect(nextSort({ columnId: "name", direction: "asc" }, "name")).toEqual({
      columnId: "name",
      direction: "desc",
    });
    expect(nextSort({ columnId: "name", direction: "desc" }, "name")).toBeNull();
    expect(nextSort({ columnId: "name", direction: "desc" }, "budget")).toEqual({
      columnId: "budget",
      direction: "asc",
    });
  });

  it.each([
    [1, 3, [1, 2, 3]],
    [1, 12, [1, 2, 3, 4, 5, "…", 12]],
    [6, 12, [1, "…", 5, 6, 7, "…", 12]],
    [12, 12, [1, "…", 8, 9, 10, 11, 12]],
  ])("pageItems(%i, %i)", (page, count, expected) => {
    expect(pageItems(page, count)).toEqual(expected);
  });
});
