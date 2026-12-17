"use client";

import * as RadixDialog from "@radix-ui/react-dialog";
import {
  Fragment,
  useCallback,
  useId,
  useMemo,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { cx } from "../../utils/cx";
import styles from "./DataTable.module.css";
import { SelectFilter, TextFilter } from "./DataTableFilter";
import {
  countActiveFilters,
  distinctOptions,
  formatValue,
  getColumnValue,
  nextSort,
  pageItems,
  processRows,
} from "./rows";
import {
  defaultLabels,
  type DataTableColumn,
  type DataTableFilters,
  type DataTableLabels,
  type DataTableSort,
} from "./types";

/** Phones: cards instead of rows, and the editor opens as a full-screen panel. */
const MOBILE_QUERY = "(max-width: 47.999rem)";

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

function useControllable<V>(
  value: V | undefined,
  defaultValue: V,
  onChange: ((value: V) => void) | undefined,
): [V, (value: V) => void] {
  const [inner, setInner] = useState(defaultValue);
  const controlled = value !== undefined;
  const set = useCallback(
    (next: V) => {
      if (!controlled) setInner(next);
      onChange?.(next);
    },
    [controlled, onChange],
  );
  return [controlled ? value : inner, set];
}

function Checkbox({
  checked,
  indeterminate = false,
  label,
  onChange,
}: {
  checked: boolean;
  indeterminate?: boolean;
  label: string;
  onChange: () => void;
}) {
  return (
    <input
      type="checkbox"
      className={styles.checkbox}
      checked={checked}
      aria-label={label}
      ref={(node) => {
        if (node) node.indeterminate = indeterminate;
      }}
      onChange={onChange}
    />
  );
}

function Icon({ path, className }: { path: string; className?: string }) {
  return (
    <svg className={cx(styles.icon, className)} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ICONS = {
  search: "M7 11.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM10.5 10.5L14 14",
  chevronRight: "M6 4l4 4-4 4",
  chevronLeft: "M10 4L6 8l4 4",
  sortAsc: "M8 13V3M4.5 6.5L8 3l3.5 3.5",
  sortDesc: "M8 3v10M4.5 9.5L8 13l3.5-3.5",
  sortNone: "M5 6l3-3 3 3M5 10l3 3 3-3",
  filter: "M2.5 4h11M4.5 8h7M6.5 12h3",
  close: "M4 4l8 8M12 4l-8 8",
};

/** Clicks on these elements inside a row do not open the editor. */
const INTERACTIVE = "a, button, input, select, textarea, label, [role='button']";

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
export function DataTable<T>({
  data,
  columns,
  getRowId,
  label,
  manual = false,
  rowCount,
  loading = false,
  onQueryChange,
  search: searchProp,
  defaultSearch = "",
  onSearchChange,
  filters: filtersProp,
  defaultFilters = {},
  onFiltersChange,
  sort: sortProp,
  defaultSort = null,
  onSortChange,
  page: pageProp,
  defaultPage = 1,
  onPageChange,
  pageSize: pageSizeProp,
  defaultPageSize = 10,
  onPageSizeChange,
  pageSizeOptions = [10, 25, 50],
  selectable = false,
  selectedIds: selectedProp,
  defaultSelectedIds = [],
  onSelectionChange,
  bulkActions,
  renderEditor,
  editorTitle,
  expandedId: expandedProp,
  defaultExpandedId = null,
  onExpandedChange,
  locale = "fr-FR",
  labels: labelsProp,
  className,
}: DataTableProps<T>) {
  const labels = { ...defaultLabels, ...labelsProp };
  const id = useId();
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [search, setSearchState] = useControllable(searchProp, defaultSearch, onSearchChange);
  const [filters, setFiltersState] = useControllable(filtersProp, defaultFilters, onFiltersChange);
  const [sort, setSortState] = useControllable(sortProp, defaultSort, onSortChange);
  const [page, setPageState] = useControllable(pageProp, defaultPage, onPageChange);
  const [pageSize, setPageSizeState] = useControllable(
    pageSizeProp,
    defaultPageSize,
    onPageSizeChange,
  );
  const [selectedIds, setSelectedIds] = useControllable(
    selectedProp,
    defaultSelectedIds,
    onSelectionChange,
  );
  const [expandedId, setExpandedId] = useControllable(
    expandedProp,
    defaultExpandedId,
    onExpandedChange,
  );

  // ---- Rows of the current page ----
  const processed = useMemo(
    () => (manual ? [...data] : processRows(data, columns, { search, filters, sort, locale })),
    [manual, data, columns, search, filters, sort, locale],
  );
  const total = manual ? (rowCount ?? data.length) : processed.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(Math.max(1, page), pageCount);
  const pageRows = manual
    ? processed
    : processed.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const pageIds = pageRows.map(getRowId);
  const firstRow = total === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const lastRow = Math.min(total, firstRow + pageRows.length - 1);

  // ---- Query changes: anything that reshapes the list goes back to page 1 ----
  const updateQuery = (changes: Partial<DataTableQuery>) => {
    const reshapes =
      "search" in changes || "filters" in changes || "sort" in changes || "pageSize" in changes;
    const next: DataTableQuery = {
      search,
      filters,
      sort,
      page: currentPage,
      pageSize,
      ...changes,
      ...(reshapes ? { page: 1 } : {}),
    };
    if ("search" in changes) setSearchState(next.search);
    if ("filters" in changes) setFiltersState(next.filters);
    if ("sort" in changes) setSortState(next.sort);
    if ("pageSize" in changes) setPageSizeState(next.pageSize);
    if (next.page !== currentPage) setPageState(next.page);
    if (expandedId !== null) setExpandedId(null);
    onQueryChange?.(next);
  };
  const goToPage = (next: number) => updateQuery({ page: next });
  const setSearch = (next: string) => updateQuery({ search: next });
  const setFilter = (columnId: string, value: string[] | string) =>
    updateQuery({ filters: { ...filters, [columnId]: value } });
  const clearFilters = () => updateQuery({ filters: {} });
  const setSort = (next: DataTableSort | null) => updateQuery({ sort: next });
  const setPageSize = (next: number) => updateQuery({ pageSize: next });
  const toggleRow = (rowId: string) =>
    setSelectedIds(
      selectedIds.includes(rowId)
        ? selectedIds.filter((x) => x !== rowId)
        : [...selectedIds, rowId],
    );
  const pageSelectedCount = pageIds.filter((x) => selectedIds.includes(x)).length;
  const allPageSelected = pageIds.length > 0 && pageSelectedCount === pageIds.length;
  const togglePage = () =>
    setSelectedIds(
      allPageSelected
        ? selectedIds.filter((x) => !pageIds.includes(x))
        : [...selectedIds, ...pageIds.filter((x) => !selectedIds.includes(x))],
    );
  const clearSelection = () => setSelectedIds([]);
  const toggleEditor = (rowId: string) => setExpandedId(expandedId === rowId ? null : rowId);

  // ---- Derived UI data ----
  const filterColumns = columns.filter((column) => column.filter);
  const activeFilterCount = countActiveFilters(filters);
  const sortableColumns = columns.filter((column) => column.sortable);
  const primaryColumn = columns[0];
  const expandedRow =
    renderEditor && expandedId !== null
      ? pageRows.find((row) => getRowId(row) === expandedId)
      : undefined;
  const colCount = columns.length + (selectable ? 1 : 0) + (renderEditor ? 1 : 0);
  const editorId = `${id}-editor`;

  const cellContent = (column: DataTableColumn<T>, row: T): ReactNode =>
    column.cell ? column.cell(row) : formatValue(getColumnValue(column, row), locale) || "—";

  const onRowClick = (event: MouseEvent<HTMLElement>, rowId: string) => {
    if (!renderEditor) return;
    const target = event.target as HTMLElement;
    const interactive = target.closest(INTERACTIVE);
    if (interactive && event.currentTarget.contains(interactive)) return;
    toggleEditor(rowId);
  };

  const editor = expandedRow
    ? renderEditor?.(expandedRow, { close: () => setExpandedId(null) })
    : null;

  // ---- Toolbar ----
  const toolbar = (
    <div className={styles.toolbar}>
      <div className={styles.toolbarMain}>
        <label className={styles.search}>
          <Icon path={ICONS.search} />
          <span className={styles.srOnly}>{labels.search}</span>
          <input
            type="search"
            className={styles.searchInput}
            value={search}
            placeholder={labels.searchPlaceholder}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        {(filterColumns.length > 0 || sortableColumns.length > 0) && (
          <div className={styles.mobileControls}>
            {filterColumns.length > 0 && (
              <button
                type="button"
                className={cx(styles.mobileButton, activeFilterCount > 0 && styles.chipActive)}
                aria-expanded={filtersOpen}
                aria-controls={`${id}-filters`}
                onClick={() => setFiltersOpen(!filtersOpen)}
              >
                <Icon path={ICONS.filter} />
                {labels.filters}
                {activeFilterCount > 0 && ` (${activeFilterCount})`}
              </button>
            )}
            {sortableColumns.length > 0 && (
              <label className={styles.mobileButton}>
                <span className={styles.srOnly}>{labels.sortBy}</span>
                <select
                  className={styles.sortSelect}
                  value={sort ? `${sort.columnId}:${sort.direction}` : ""}
                  onChange={(event) => {
                    const [columnId, direction] = event.target.value.split(":");
                    setSort(
                      columnId && (direction === "asc" || direction === "desc")
                        ? { columnId, direction }
                        : null,
                    );
                  }}
                >
                  <option value="">{labels.sortNone}</option>
                  {sortableColumns.map((column) => (
                    <Fragment key={column.id}>
                      <option value={`${column.id}:asc`}>{labels.sortAsc(column.header)}</option>
                      <option value={`${column.id}:desc`}>{labels.sortDesc(column.header)}</option>
                    </Fragment>
                  ))}
                </select>
              </label>
            )}
          </div>
        )}

        {filterColumns.length > 0 && (
          <div id={`${id}-filters`} className={styles.filters} data-open={filtersOpen || undefined}>
            {filterColumns.map((column) => {
              const filter = column.filter!;
              const value = filters[column.id];
              return filter.type === "select" ? (
                <SelectFilter
                  key={column.id}
                  header={column.header}
                  options={filter.options ?? distinctOptions(data, column, locale)}
                  value={Array.isArray(value) ? value : []}
                  onChange={(next) => setFilter(column.id, next)}
                />
              ) : (
                <TextFilter
                  key={column.id}
                  header={column.header}
                  value={typeof value === "string" ? value : ""}
                  placeholder={filter.placeholder ?? labels.filterPlaceholder}
                  onChange={(next) => setFilter(column.id, next)}
                />
              );
            })}
            {activeFilterCount > 0 && (
              <button type="button" className={styles.clearButton} onClick={clearFilters}>
                {labels.clearFilters}
              </button>
            )}
          </div>
        )}
      </div>
      <span className={styles.count} aria-live="polite">
        {labels.count(total)}
      </span>
    </div>
  );

  // ---- Bulk actions ----
  const bulkBar =
    selectable && selectedIds.length > 0 ? (
      <div
        className={styles.bulkBar}
        role="region"
        aria-label={labels.selected(selectedIds.length)}
      >
        <span className={styles.bulkCount}>{labels.selected(selectedIds.length)}</span>
        <button type="button" className={styles.ghostButton} onClick={clearSelection}>
          {labels.deselectAll}
        </button>
        {bulkActions && (
          <div className={styles.bulkActions}>{bulkActions({ selectedIds, clearSelection })}</div>
        )}
      </div>
    ) : null;

  // ---- Desktop table ----
  const table = (
    <div className={styles.tableWrap}>
      <table className={styles.table} aria-label={label} aria-busy={loading || undefined}>
        <thead>
          <tr>
            {selectable && (
              <th scope="col" className={styles.checkCell}>
                <Checkbox
                  checked={allPageSelected}
                  indeterminate={pageSelectedCount > 0 && !allPageSelected}
                  label={labels.selectAll}
                  onChange={togglePage}
                />
              </th>
            )}
            {columns.map((column) => {
              const direction = sort?.columnId === column.id ? sort.direction : null;
              return (
                <th
                  key={column.id}
                  scope="col"
                  className={cx(styles.th, column.align === "end" && styles.end)}
                  style={column.width ? { width: column.width } : undefined}
                  aria-sort={
                    direction === "asc"
                      ? "ascending"
                      : direction === "desc"
                        ? "descending"
                        : undefined
                  }
                >
                  {column.sortable ? (
                    <button
                      type="button"
                      className={cx(styles.sortButton, direction && styles.sorted)}
                      onClick={() => setSort(nextSort(sort, column.id))}
                    >
                      {column.header}
                      <Icon
                        path={
                          direction === "asc"
                            ? ICONS.sortAsc
                            : direction === "desc"
                              ? ICONS.sortDesc
                              : ICONS.sortNone
                        }
                        className={styles.sortIcon}
                      />
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              );
            })}
            {renderEditor && (
              <th scope="col" className={styles.expandCell}>
                <span className={styles.srOnly}>{labels.openRow}</span>
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {pageRows.length === 0 && (
            <tr>
              <td colSpan={colCount} className={styles.empty}>
                {labels.empty}
              </td>
            </tr>
          )}
          {pageRows.map((row) => {
            const rowId = getRowId(row);
            const selected = selectedIds.includes(rowId);
            const expanded = expandedRow !== undefined && expandedId === rowId;
            return (
              <Fragment key={rowId}>
                <tr
                  className={cx(styles.row, renderEditor && styles.clickable)}
                  data-selected={selected || undefined}
                  data-expanded={expanded || undefined}
                  onClick={(event) => onRowClick(event, rowId)}
                >
                  {selectable && (
                    <td className={styles.checkCell}>
                      <Checkbox
                        checked={selected}
                        label={labels.selectRow}
                        onChange={() => toggleRow(rowId)}
                      />
                    </td>
                  )}
                  {columns.map((column, index) =>
                    index === 0 ? (
                      <th
                        key={column.id}
                        scope="row"
                        className={cx(
                          styles.td,
                          styles.primary,
                          column.align === "end" && styles.end,
                        )}
                      >
                        {cellContent(column, row)}
                      </th>
                    ) : (
                      <td
                        key={column.id}
                        className={cx(styles.td, column.align === "end" && styles.end)}
                      >
                        {cellContent(column, row)}
                      </td>
                    ),
                  )}
                  {renderEditor && (
                    <td className={styles.expandCell}>
                      <button
                        type="button"
                        className={styles.expandButton}
                        aria-expanded={expanded}
                        aria-controls={expanded && !isMobile ? editorId : undefined}
                        aria-label={labels.openRow}
                        onClick={() => toggleEditor(rowId)}
                      >
                        <Icon path={ICONS.chevronRight} className={styles.expandIcon} />
                      </button>
                    </td>
                  )}
                </tr>
                {expanded && !isMobile && (
                  <tr className={styles.editorRow}>
                    <td colSpan={colCount}>
                      <div
                        id={editorId}
                        className={cx(styles.editor, selectable && styles.editorIndented)}
                        role="region"
                        aria-label={labels.editorTitle}
                      >
                        {editor}
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  // ---- Phone cards ----
  const cards = (
    <ul className={styles.cards} aria-label={label} aria-busy={loading || undefined}>
      {pageRows.length === 0 && <li className={styles.empty}>{labels.empty}</li>}
      {pageRows.map((row) => {
        const rowId = getRowId(row);
        const selected = selectedIds.includes(rowId);
        const title = primaryColumn ? cellContent(primaryColumn, row) : rowId;
        return (
          <li
            key={rowId}
            className={cx(styles.card, renderEditor && styles.clickable)}
            data-selected={selected || undefined}
            onClick={(event) => onRowClick(event, rowId)}
          >
            <div className={styles.cardHeader}>
              {selectable && (
                <Checkbox
                  checked={selected}
                  label={labels.selectRow}
                  onChange={() => toggleRow(rowId)}
                />
              )}
              {renderEditor ? (
                <button
                  type="button"
                  className={styles.cardTitleButton}
                  aria-haspopup="dialog"
                  onClick={() => toggleEditor(rowId)}
                >
                  <span className={styles.cardTitle}>{title}</span>
                  <Icon path={ICONS.chevronRight} />
                </button>
              ) : (
                <span className={styles.cardTitle}>{title}</span>
              )}
            </div>
            <dl className={cx(styles.cardFields, selectable && styles.cardFieldsIndented)}>
              {columns.slice(1).map((column) =>
                column.hideOnMobile ? null : (
                  <div key={column.id} className={styles.cardField}>
                    <dt>{column.header}</dt>
                    <dd>{cellContent(column, row)}</dd>
                  </div>
                ),
              )}
            </dl>
          </li>
        );
      })}
    </ul>
  );

  // ---- Pagination ----
  const pagination = (
    <div className={styles.footer}>
      <label className={styles.pageSize}>
        {labels.rowsPerPage}
        <select
          className={styles.select}
          value={pageSize}
          onChange={(event) => setPageSize(Number(event.target.value))}
        >
          {[...new Set([...pageSizeOptions, pageSize])]
            .sort((a, b) => a - b)
            .map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
        </select>
      </label>
      <span className={styles.range}>{labels.range(firstRow, lastRow, total)}</span>
      <nav className={styles.pages} aria-label={labels.pagination}>
        <button
          type="button"
          className={styles.pageButton}
          aria-label={labels.previousPage}
          disabled={currentPage <= 1}
          onClick={() => goToPage(currentPage - 1)}
        >
          <Icon path={ICONS.chevronLeft} />
        </button>
        <span className={styles.pageOf}>{labels.pageOf(currentPage, pageCount)}</span>
        {pageItems(currentPage, pageCount).map((item, index) =>
          item === "…" ? (
            <span key={`gap-${index}`} className={styles.pageGap} aria-hidden="true">
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              className={styles.pageNumber}
              aria-label={labels.page(item)}
              aria-current={item === currentPage ? "page" : undefined}
              onClick={() => goToPage(item)}
            >
              {item}
            </button>
          ),
        )}
        <button
          type="button"
          className={styles.pageButton}
          aria-label={labels.nextPage}
          disabled={currentPage >= pageCount}
          onClick={() => goToPage(currentPage + 1)}
        >
          <Icon path={ICONS.chevronRight} />
        </button>
      </nav>
    </div>
  );

  return (
    <div className={cx(styles.root, loading && styles.loading, className)}>
      {toolbar}
      {bulkBar}
      {table}
      {cards}
      {pagination}

      {renderEditor && (
        <RadixDialog.Root
          open={isMobile && expandedRow !== undefined}
          onOpenChange={(open) => {
            if (!open) setExpandedId(null);
          }}
        >
          <RadixDialog.Portal>
            <RadixDialog.Content className={styles.panel} aria-describedby={undefined}>
              <div className={styles.panelHeader}>
                <RadixDialog.Close className={styles.panelClose} aria-label={labels.closeEditor}>
                  <Icon path={ICONS.close} />
                </RadixDialog.Close>
                <div className={styles.panelTitles}>
                  <span className={styles.panelEyebrow}>{labels.editorTitle}</span>
                  <RadixDialog.Title className={styles.panelTitle}>
                    {expandedRow !== undefined &&
                      (editorTitle
                        ? editorTitle(expandedRow)
                        : primaryColumn
                          ? cellContent(primaryColumn, expandedRow)
                          : null)}
                  </RadixDialog.Title>
                </div>
              </div>
              <div className={styles.panelBody}>{isMobile ? editor : null}</div>
            </RadixDialog.Content>
          </RadixDialog.Portal>
        </RadixDialog.Root>
      )}
    </div>
  );
}
