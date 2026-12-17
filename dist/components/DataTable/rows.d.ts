import type { DataTableColumn, DataTableFilterOption, DataTableFilters, DataTableSort, DataTableValue } from "./types";
/** Lower case, without accents: "Éruption" → "eruption". */
export declare function normalizeText(text: string): string;
export declare function getColumnValue<T>(column: DataTableColumn<T>, row: T): DataTableValue;
/** Display text of a value, also used for search and select filters. */
export declare function formatValue(value: DataTableValue, locale: string): string;
export declare function isFilterActive(value: DataTableFilters[string]): boolean;
export declare function countActiveFilters(filters: DataTableFilters): number;
/** Distinct values of a column, sorted, as select-filter options. */
export declare function distinctOptions<T>(data: readonly T[], column: DataTableColumn<T>, locale: string): DataTableFilterOption[];
export interface ProcessOptions {
    search: string;
    filters: DataTableFilters;
    sort: DataTableSort | null;
    locale: string;
}
/** Applies the global search, the column filters and the sort (client mode). */
export declare function processRows<T>(data: readonly T[], columns: readonly DataTableColumn<T>[], { search, filters, sort, locale }: ProcessOptions): T[];
/** Page numbers to show, with "…" gaps: [1, "…", 4, 5, 6, "…", 12]. */
export declare function pageItems(page: number, pageCount: number): (number | "…")[];
/** Next sort state when a header is clicked: ascending → descending → none. */
export declare function nextSort(current: DataTableSort | null, columnId: string): DataTableSort | null;
