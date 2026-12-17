import type { ReactNode } from "react";

/** A value a column exposes for sorting, filtering and searching. */
export type DataTableValue = string | number | boolean | Date | null | undefined;

export type DataTableSortDirection = "asc" | "desc";

export interface DataTableSort {
  columnId: string;
  direction: DataTableSortDirection;
}

/** Active column filters, by column id: selected values (select filter) or a text (text filter). */
export type DataTableFilters = Record<string, string[] | string | undefined>;

export interface DataTableFilterOption {
  value: string;
  label: string;
}

export type DataTableColumnFilter =
  | {
      type: "select";
      /** Choices offered. Default (client mode): the distinct values found in `data`. */
      options?: DataTableFilterOption[];
    }
  | { type: "text"; placeholder?: string };

export interface DataTableColumn<T> {
  /** Unique id. Also the default property read from a row when `value` is not given. */
  id: string;
  /** Column title: table header, card label on phones, sort and filter menus. */
  header: string;
  /** Value used to sort, filter and search. @default row[id] */
  value?: (row: T) => DataTableValue;
  /** Cell content. @default the formatted value */
  cell?: (row: T) => ReactNode;
  /** Adds a sort button to the header. @default false */
  sortable?: boolean;
  /** Custom sort order, ascending. @default compares `value` */
  compare?: (a: T, b: T) => number;
  /** Included in the global search. @default true */
  searchable?: boolean;
  /** Adds a filter to the toolbar. */
  filter?: DataTableColumnFilter;
  /** Horizontal alignment, e.g. "end" for amounts. @default "start" */
  align?: "start" | "end";
  /** Column width on desktop, any CSS length (e.g. "30%", "12rem"). */
  width?: string;
  /** Hides the column from the cards shown on phones. @default false */
  hideOnMobile?: boolean;
}

export interface DataTableLabels {
  search: string;
  searchPlaceholder: string;
  clearFilters: string;
  filters: string;
  sortBy: string;
  sortNone: string;
  sortAsc: (header: string) => string;
  sortDesc: (header: string) => string;
  count: (total: number) => string;
  selected: (count: number) => string;
  deselectAll: string;
  selectAll: string;
  selectRow: string;
  openRow: string;
  closeEditor: string;
  editorTitle: string;
  rowsPerPage: string;
  range: (from: number, to: number, total: number) => string;
  pageOf: (page: number, pageCount: number) => string;
  pagination: string;
  previousPage: string;
  nextPage: string;
  page: (page: number) => string;
  empty: string;
  filterPlaceholder: string;
}

export const defaultLabels: DataTableLabels = {
  search: "Rechercher",
  searchPlaceholder: "Rechercher…",
  clearFilters: "Effacer les filtres",
  filters: "Filtres",
  sortBy: "Trier",
  sortNone: "Aucun tri",
  sortAsc: (header) => `${header} (croissant)`,
  sortDesc: (header) => `${header} (décroissant)`,
  count: (total) => `${total} ${total > 1 ? "lignes" : "ligne"}`,
  selected: (count) => `${count} ${count > 1 ? "sélectionnés" : "sélectionné"}`,
  deselectAll: "Désélectionner",
  selectAll: "Tout sélectionner",
  selectRow: "Sélectionner la ligne",
  openRow: "Ouvrir",
  closeEditor: "Fermer",
  editorTitle: "Modifier",
  rowsPerPage: "Lignes par page",
  range: (from, to, total) => (total === 0 ? "0 sur 0" : `${from}–${to} sur ${total}`),
  pageOf: (page, pageCount) => `Page ${page} sur ${pageCount}`,
  pagination: "Pagination",
  previousPage: "Page précédente",
  nextPage: "Page suivante",
  page: (page) => `Page ${page}`,
  empty: "Aucun résultat",
  filterPlaceholder: "Contient…",
};
