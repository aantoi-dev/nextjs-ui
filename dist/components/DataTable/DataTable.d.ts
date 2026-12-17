import { type ReactNode } from "react";
import { type DataTableColumn, type DataTableFilters, type DataTableLabels, type DataTableSort } from "./types";
export interface DataTableBulkActionsContext {
    selectedIds: string[];
    clearSelection: () => void;
}
/** Everything that decides which rows are shown. */
export interface DataTableQuery {
    search: string;
    filters: DataTableFilters;
    sort: DataTableSort | null;
    page: number;
    pageSize: number;
}
export interface DataTableEditorContext {
    /** Closes the editor (call it after saving or cancelling). */
    close: () => void;
}
export interface DataTableProps<T> {
    /** Rows to show. In `manual` mode: only the current page, already searched, filtered and sorted. */
    data: readonly T[];
    columns: readonly DataTableColumn<T>[];
    /** Stable id of a row, used for selection and the editor. */
    getRowId: (row: T) => string;
    /** Accessible name of the table. */
    label: string;
    /**
     * Server mode: the table does not search, filter, sort or paginate `data` itself;
     * it reports every change through the `on…Change` callbacks so your app can fetch
     * the matching page (e.g. from Next.js `searchParams`). Give `rowCount` too.
     * @default false
     */
    manual?: boolean;
    /** Total number of rows across all pages, in `manual` mode. */
    rowCount?: number;
    /** Dims the rows and marks the table busy while a page loads (`manual` mode). */
    loading?: boolean;
    /**
     * Called once per user action with the whole new query (search, filters, sort, page,
     * page size). Prefer it to the separate callbacks to sync the URL in `manual` mode:
     * a new search also resets the page, and one call carries both changes.
     */
    onQueryChange?: (query: DataTableQuery) => void;
    /** Global search (controlled). */
    search?: string;
    defaultSearch?: string;
    onSearchChange?: (search: string) => void;
    /** Column filters, by column id (controlled). */
    filters?: DataTableFilters;
    defaultFilters?: DataTableFilters;
    onFiltersChange?: (filters: DataTableFilters) => void;
    /** Sort (controlled); `null` for none. */
    sort?: DataTableSort | null;
    defaultSort?: DataTableSort | null;
    onSortChange?: (sort: DataTableSort | null) => void;
    /** Current page, from 1 (controlled). */
    page?: number;
    defaultPage?: number;
    onPageChange?: (page: number) => void;
    /** Rows per page (controlled). */
    pageSize?: number;
    /** @default 10 */
    defaultPageSize?: number;
    onPageSizeChange?: (pageSize: number) => void;
    /** Choices in the "rows per page" menu. @default [10, 25, 50] */
    pageSizeOptions?: number[];
    /** Adds a checkbox to each row and a "select all" checkbox. @default false */
    selectable?: boolean;
    /** Selected row ids (controlled). */
    selectedIds?: string[];
    defaultSelectedIds?: string[];
    onSelectionChange?: (selectedIds: string[]) => void;
    /** Buttons shown in the bar that appears while rows are selected. */
    bulkActions?: (context: DataTableBulkActionsContext) => ReactNode;
    /**
     * Content of the panel that opens when a row is clicked, typically an edit form:
     * under the row on larger screens, full screen on phones. One row at a time.
     */
    renderEditor?: (row: T, context: DataTableEditorContext) => ReactNode;
    /** Title of the editor panel on phones. @default the first column's value */
    editorTitle?: (row: T) => ReactNode;
    /** Id of the row whose editor is open (controlled); `null` when closed. */
    expandedId?: string | null;
    defaultExpandedId?: string | null;
    onExpandedChange?: (expandedId: string | null) => void;
    /** Locale for numbers, dates and sorting. @default "fr-FR" */
    locale?: string;
    /** Texts of the table, French by default. */
    labels?: Partial<DataTableLabels>;
    className?: string;
}
/**
 * Data table with search, column filters, sorting, pagination, row selection with
 * bulk actions, and an editor panel that opens under a clicked row.
 *
 * - Client mode (default): pass every row in `data`; the table does the rest.
 * - Server mode (`manual`): pass the current page and `rowCount`, and react to the
 *   `on…Change` callbacks (e.g. by updating Next.js `searchParams`).
 * - Phones (below 48rem): rows become stacked cards, filters fold behind a button,
 *   and the editor opens full screen.
 *
 * Columns hold render functions, so define them in a client component.
 */
export declare function DataTable<T>({ data, columns, getRowId, label, manual, rowCount, loading, onQueryChange, search: searchProp, defaultSearch, onSearchChange, filters: filtersProp, defaultFilters, onFiltersChange, sort: sortProp, defaultSort, onSortChange, page: pageProp, defaultPage, onPageChange, pageSize: pageSizeProp, defaultPageSize, onPageSizeChange, pageSizeOptions, selectable, selectedIds: selectedProp, defaultSelectedIds, onSelectionChange, bulkActions, renderEditor, editorTitle, expandedId: expandedProp, defaultExpandedId, onExpandedChange, locale, labels: labelsProp, className, }: DataTableProps<T>): import("react").JSX.Element;
