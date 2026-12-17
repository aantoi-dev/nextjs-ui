// Pure helpers behind the DataTable's client mode: search, filters, sort, pagination.
import type {
  DataTableColumn,
  DataTableFilterOption,
  DataTableFilters,
  DataTableSort,
  DataTableValue,
} from "./types";

/** Lower case, without accents: "Éruption" → "eruption". */
export function normalizeText(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function getColumnValue<T>(column: DataTableColumn<T>, row: T): DataTableValue {
  if (column.value) return column.value(row);
  const value = (row as Record<string, unknown>)[column.id];
  if (
    value == null ||
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean" ||
    value instanceof Date
  ) {
    return value;
  }
  return String(value);
}

/** Display text of a value, also used for search and select filters. */
export function formatValue(value: DataTableValue, locale: string): string {
  if (value == null) return "";
  if (value instanceof Date) return value.toLocaleDateString(locale);
  if (typeof value === "number") return value.toLocaleString(locale);
  return String(value);
}

function compareValues(a: DataTableValue, b: DataTableValue, locale: string): number {
  if (a instanceof Date) a = a.getTime();
  if (b instanceof Date) b = b.getTime();
  if (typeof a === "number" && typeof b === "number") return a - b;
  if (typeof a === "boolean" && typeof b === "boolean") return Number(a) - Number(b);
  return String(a).localeCompare(String(b), locale, { numeric: true, sensitivity: "base" });
}

function isEmpty(value: DataTableValue): boolean {
  return value == null || value === "";
}

export function isFilterActive(value: DataTableFilters[string]): boolean {
  return Array.isArray(value) ? value.length > 0 : Boolean(value && value.trim());
}

export function countActiveFilters(filters: DataTableFilters): number {
  return Object.values(filters).filter(isFilterActive).length;
}

/** Distinct values of a column, sorted, as select-filter options. */
export function distinctOptions<T>(
  data: readonly T[],
  column: DataTableColumn<T>,
  locale: string,
): DataTableFilterOption[] {
  const seen = new Map<string, string>();
  for (const row of data) {
    const value = getColumnValue(column, row);
    if (isEmpty(value)) continue;
    const key = formatValue(value, locale);
    if (!seen.has(key)) seen.set(key, key);
  }
  return [...seen.keys()]
    .sort((a, b) => a.localeCompare(b, locale, { numeric: true, sensitivity: "base" }))
    .map((value) => ({ value, label: value }));
}

export interface ProcessOptions {
  search: string;
  filters: DataTableFilters;
  sort: DataTableSort | null;
  locale: string;
}

/** Applies the global search, the column filters and the sort (client mode). */
export function processRows<T>(
  data: readonly T[],
  columns: readonly DataTableColumn<T>[],
  { search, filters, sort, locale }: ProcessOptions,
): T[] {
  const query = normalizeText(search.trim());
  const searchable = columns.filter((column) => column.searchable !== false);
  const activeFilters = columns.flatMap((column) => {
    const value = filters[column.id];
    return column.filter && isFilterActive(value) ? [{ column, value: value! }] : [];
  });

  let rows = data.filter((row) => {
    if (
      query &&
      !searchable.some((column) =>
        normalizeText(formatValue(getColumnValue(column, row), locale)).includes(query),
      )
    ) {
      return false;
    }
    return activeFilters.every(({ column, value }) => {
      const text = formatValue(getColumnValue(column, row), locale);
      return Array.isArray(value)
        ? value.includes(text)
        : normalizeText(text).includes(normalizeText(value.trim()));
    });
  });

  const column = sort && columns.find((c) => c.id === sort.columnId);
  if (sort && column) {
    const direction = sort.direction === "desc" ? -1 : 1;
    rows = rows
      .map((row, index) => ({ row, index }))
      .sort((a, b) => {
        if (column.compare) return column.compare(a.row, b.row) * direction || a.index - b.index;
        const va = getColumnValue(column, a.row);
        const vb = getColumnValue(column, b.row);
        // Empty values always go last, whatever the direction.
        if (isEmpty(va) || isEmpty(vb)) {
          return Number(isEmpty(va)) - Number(isEmpty(vb)) || a.index - b.index;
        }
        return compareValues(va, vb, locale) * direction || a.index - b.index;
      })
      .map(({ row }) => row);
  }
  return rows;
}

/** Page numbers to show, with "…" gaps: [1, "…", 4, 5, 6, "…", 12]. */
export function pageItems(page: number, pageCount: number): (number | "…")[] {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1);
  const items: (number | "…")[] = [1];
  const start = Math.max(2, Math.min(page - 1, pageCount - 4));
  const end = Math.min(pageCount - 1, Math.max(page + 1, 5));
  if (start > 2) items.push("…");
  for (let p = start; p <= end; p++) items.push(p);
  if (end < pageCount - 1) items.push("…");
  items.push(pageCount);
  return items;
}

/** Next sort state when a header is clicked: ascending → descending → none. */
export function nextSort(current: DataTableSort | null, columnId: string): DataTableSort | null {
  if (!current || current.columnId !== columnId) return { columnId, direction: "asc" };
  if (current.direction === "asc") return { columnId, direction: "desc" };
  return null;
}
