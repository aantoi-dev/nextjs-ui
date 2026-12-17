"use client";
import * as RadixDialog from "@radix-ui/react-dialog";
import { Fragment, useCallback, useId, useMemo, useState } from "react";
import { useMediaQuery } from "../../hooks/useMediaQuery.js";
import { cx } from "../../utils/cx.js";
import DataTable_module_default from "./DataTable.module.css.js";
import { SelectFilter, TextFilter } from "./DataTableFilter.js";
import { countActiveFilters, distinctOptions, formatValue, getColumnValue, nextSort, pageItems, processRows } from "./rows.js";
import { defaultLabels } from "./types.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/DataTable/DataTable.tsx
/** Phones: cards instead of rows, and the editor opens as a full-screen panel. */
var MOBILE_QUERY = "(max-width: 47.999rem)";
function useControllable(value, defaultValue, onChange) {
	const [inner, setInner] = useState(defaultValue);
	const controlled = value !== void 0;
	const set = useCallback((next) => {
		if (!controlled) setInner(next);
		onChange?.(next);
	}, [controlled, onChange]);
	return [controlled ? value : inner, set];
}
function Checkbox({ checked, indeterminate = false, label, onChange }) {
	return /* @__PURE__ */ jsx("input", {
		type: "checkbox",
		className: DataTable_module_default.checkbox,
		checked,
		"aria-label": label,
		ref: (node) => {
			if (node) node.indeterminate = indeterminate;
		},
		onChange
	});
}
function Icon({ path, className }) {
	return /* @__PURE__ */ jsx("svg", {
		className: cx(DataTable_module_default.icon, className),
		viewBox: "0 0 16 16",
		fill: "none",
		"aria-hidden": "true",
		children: /* @__PURE__ */ jsx("path", {
			d: path,
			stroke: "currentColor",
			strokeWidth: "1.6",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
var ICONS = {
	search: "M7 11.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM10.5 10.5L14 14",
	chevronRight: "M6 4l4 4-4 4",
	chevronLeft: "M10 4L6 8l4 4",
	sortAsc: "M8 13V3M4.5 6.5L8 3l3.5 3.5",
	sortDesc: "M8 3v10M4.5 9.5L8 13l3.5-3.5",
	sortNone: "M5 6l3-3 3 3M5 10l3 3 3-3",
	filter: "M2.5 4h11M4.5 8h7M6.5 12h3",
	close: "M4 4l8 8M12 4l-8 8"
};
/** Clicks on these elements inside a row do not open the editor. */
var INTERACTIVE = "a, button, input, select, textarea, label, [role='button']";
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
function DataTable({ data, columns, getRowId, label, manual = false, rowCount, loading = false, onQueryChange, search: searchProp, defaultSearch = "", onSearchChange, filters: filtersProp, defaultFilters = {}, onFiltersChange, sort: sortProp, defaultSort = null, onSortChange, page: pageProp, defaultPage = 1, onPageChange, pageSize: pageSizeProp, defaultPageSize = 10, onPageSizeChange, pageSizeOptions = [
	10,
	25,
	50
], selectable = false, selectedIds: selectedProp, defaultSelectedIds = [], onSelectionChange, bulkActions, renderEditor, editorTitle, expandedId: expandedProp, defaultExpandedId = null, onExpandedChange, locale = "fr-FR", labels: labelsProp, className }) {
	const labels = {
		...defaultLabels,
		...labelsProp
	};
	const id = useId();
	const isMobile = useMediaQuery(MOBILE_QUERY);
	const [filtersOpen, setFiltersOpen] = useState(false);
	const [search, setSearchState] = useControllable(searchProp, defaultSearch, onSearchChange);
	const [filters, setFiltersState] = useControllable(filtersProp, defaultFilters, onFiltersChange);
	const [sort, setSortState] = useControllable(sortProp, defaultSort, onSortChange);
	const [page, setPageState] = useControllable(pageProp, defaultPage, onPageChange);
	const [pageSize, setPageSizeState] = useControllable(pageSizeProp, defaultPageSize, onPageSizeChange);
	const [selectedIds, setSelectedIds] = useControllable(selectedProp, defaultSelectedIds, onSelectionChange);
	const [expandedId, setExpandedId] = useControllable(expandedProp, defaultExpandedId, onExpandedChange);
	const processed = useMemo(() => manual ? [...data] : processRows(data, columns, {
		search,
		filters,
		sort,
		locale
	}), [
		manual,
		data,
		columns,
		search,
		filters,
		sort,
		locale
	]);
	const total = manual ? rowCount ?? data.length : processed.length;
	const pageCount = Math.max(1, Math.ceil(total / pageSize));
	const currentPage = Math.min(Math.max(1, page), pageCount);
	const pageRows = manual ? processed : processed.slice((currentPage - 1) * pageSize, currentPage * pageSize);
	const pageIds = pageRows.map(getRowId);
	const firstRow = total === 0 ? 0 : (currentPage - 1) * pageSize + 1;
	const lastRow = Math.min(total, firstRow + pageRows.length - 1);
	const updateQuery = (changes) => {
		const reshapes = "search" in changes || "filters" in changes || "sort" in changes || "pageSize" in changes;
		const next = {
			search,
			filters,
			sort,
			page: currentPage,
			pageSize,
			...changes,
			...reshapes ? { page: 1 } : {}
		};
		if ("search" in changes) setSearchState(next.search);
		if ("filters" in changes) setFiltersState(next.filters);
		if ("sort" in changes) setSortState(next.sort);
		if ("pageSize" in changes) setPageSizeState(next.pageSize);
		if (next.page !== currentPage) setPageState(next.page);
		if (expandedId !== null) setExpandedId(null);
		onQueryChange?.(next);
	};
	const goToPage = (next) => updateQuery({ page: next });
	const setSearch = (next) => updateQuery({ search: next });
	const setFilter = (columnId, value) => updateQuery({ filters: {
		...filters,
		[columnId]: value
	} });
	const clearFilters = () => updateQuery({ filters: {} });
	const setSort = (next) => updateQuery({ sort: next });
	const setPageSize = (next) => updateQuery({ pageSize: next });
	const toggleRow = (rowId) => setSelectedIds(selectedIds.includes(rowId) ? selectedIds.filter((x) => x !== rowId) : [...selectedIds, rowId]);
	const pageSelectedCount = pageIds.filter((x) => selectedIds.includes(x)).length;
	const allPageSelected = pageIds.length > 0 && pageSelectedCount === pageIds.length;
	const togglePage = () => setSelectedIds(allPageSelected ? selectedIds.filter((x) => !pageIds.includes(x)) : [...selectedIds, ...pageIds.filter((x) => !selectedIds.includes(x))]);
	const clearSelection = () => setSelectedIds([]);
	const toggleEditor = (rowId) => setExpandedId(expandedId === rowId ? null : rowId);
	const filterColumns = columns.filter((column) => column.filter);
	const activeFilterCount = countActiveFilters(filters);
	const sortableColumns = columns.filter((column) => column.sortable);
	const primaryColumn = columns[0];
	const expandedRow = renderEditor && expandedId !== null ? pageRows.find((row) => getRowId(row) === expandedId) : void 0;
	const colCount = columns.length + (selectable ? 1 : 0) + (renderEditor ? 1 : 0);
	const editorId = `${id}-editor`;
	const cellContent = (column, row) => column.cell ? column.cell(row) : formatValue(getColumnValue(column, row), locale) || "—";
	const onRowClick = (event, rowId) => {
		if (!renderEditor) return;
		const interactive = event.target.closest(INTERACTIVE);
		if (interactive && event.currentTarget.contains(interactive)) return;
		toggleEditor(rowId);
	};
	const editor = expandedRow ? renderEditor?.(expandedRow, { close: () => setExpandedId(null) }) : null;
	const toolbar = /* @__PURE__ */ jsxs("div", {
		className: DataTable_module_default.toolbar,
		children: [/* @__PURE__ */ jsxs("div", {
			className: DataTable_module_default.toolbarMain,
			children: [
				/* @__PURE__ */ jsxs("label", {
					className: DataTable_module_default.search,
					children: [
						/* @__PURE__ */ jsx(Icon, { path: ICONS.search }),
						/* @__PURE__ */ jsx("span", {
							className: DataTable_module_default.srOnly,
							children: labels.search
						}),
						/* @__PURE__ */ jsx("input", {
							type: "search",
							className: DataTable_module_default.searchInput,
							value: search,
							placeholder: labels.searchPlaceholder,
							onChange: (event) => setSearch(event.target.value)
						})
					]
				}),
				(filterColumns.length > 0 || sortableColumns.length > 0) && /* @__PURE__ */ jsxs("div", {
					className: DataTable_module_default.mobileControls,
					children: [filterColumns.length > 0 && /* @__PURE__ */ jsxs("button", {
						type: "button",
						className: cx(DataTable_module_default.mobileButton, activeFilterCount > 0 && DataTable_module_default.chipActive),
						"aria-expanded": filtersOpen,
						"aria-controls": `${id}-filters`,
						onClick: () => setFiltersOpen(!filtersOpen),
						children: [
							/* @__PURE__ */ jsx(Icon, { path: ICONS.filter }),
							labels.filters,
							activeFilterCount > 0 && ` (${activeFilterCount})`
						]
					}), sortableColumns.length > 0 && /* @__PURE__ */ jsxs("label", {
						className: DataTable_module_default.mobileButton,
						children: [/* @__PURE__ */ jsx("span", {
							className: DataTable_module_default.srOnly,
							children: labels.sortBy
						}), /* @__PURE__ */ jsxs("select", {
							className: DataTable_module_default.sortSelect,
							value: sort ? `${sort.columnId}:${sort.direction}` : "",
							onChange: (event) => {
								const [columnId, direction] = event.target.value.split(":");
								setSort(columnId && (direction === "asc" || direction === "desc") ? {
									columnId,
									direction
								} : null);
							},
							children: [/* @__PURE__ */ jsx("option", {
								value: "",
								children: labels.sortNone
							}), sortableColumns.map((column) => /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("option", {
								value: `${column.id}:asc`,
								children: labels.sortAsc(column.header)
							}), /* @__PURE__ */ jsx("option", {
								value: `${column.id}:desc`,
								children: labels.sortDesc(column.header)
							})] }, column.id))]
						})]
					})]
				}),
				filterColumns.length > 0 && /* @__PURE__ */ jsxs("div", {
					id: `${id}-filters`,
					className: DataTable_module_default.filters,
					"data-open": filtersOpen || void 0,
					children: [filterColumns.map((column) => {
						const filter = column.filter;
						const value = filters[column.id];
						return filter.type === "select" ? /* @__PURE__ */ jsx(SelectFilter, {
							header: column.header,
							options: filter.options ?? distinctOptions(data, column, locale),
							value: Array.isArray(value) ? value : [],
							onChange: (next) => setFilter(column.id, next)
						}, column.id) : /* @__PURE__ */ jsx(TextFilter, {
							header: column.header,
							value: typeof value === "string" ? value : "",
							placeholder: filter.placeholder ?? labels.filterPlaceholder,
							onChange: (next) => setFilter(column.id, next)
						}, column.id);
					}), activeFilterCount > 0 && /* @__PURE__ */ jsx("button", {
						type: "button",
						className: DataTable_module_default.clearButton,
						onClick: clearFilters,
						children: labels.clearFilters
					})]
				})
			]
		}), /* @__PURE__ */ jsx("span", {
			className: DataTable_module_default.count,
			"aria-live": "polite",
			children: labels.count(total)
		})]
	});
	const bulkBar = selectable && selectedIds.length > 0 ? /* @__PURE__ */ jsxs("div", {
		className: DataTable_module_default.bulkBar,
		role: "region",
		"aria-label": labels.selected(selectedIds.length),
		children: [
			/* @__PURE__ */ jsx("span", {
				className: DataTable_module_default.bulkCount,
				children: labels.selected(selectedIds.length)
			}),
			/* @__PURE__ */ jsx("button", {
				type: "button",
				className: DataTable_module_default.ghostButton,
				onClick: clearSelection,
				children: labels.deselectAll
			}),
			bulkActions && /* @__PURE__ */ jsx("div", {
				className: DataTable_module_default.bulkActions,
				children: bulkActions({
					selectedIds,
					clearSelection
				})
			})
		]
	}) : null;
	const table = /* @__PURE__ */ jsx("div", {
		className: DataTable_module_default.tableWrap,
		children: /* @__PURE__ */ jsxs("table", {
			className: DataTable_module_default.table,
			"aria-label": label,
			"aria-busy": loading || void 0,
			children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
				selectable && /* @__PURE__ */ jsx("th", {
					scope: "col",
					className: DataTable_module_default.checkCell,
					children: /* @__PURE__ */ jsx(Checkbox, {
						checked: allPageSelected,
						indeterminate: pageSelectedCount > 0 && !allPageSelected,
						label: labels.selectAll,
						onChange: togglePage
					})
				}),
				columns.map((column) => {
					const direction = sort?.columnId === column.id ? sort.direction : null;
					return /* @__PURE__ */ jsx("th", {
						scope: "col",
						className: cx(DataTable_module_default.th, column.align === "end" && DataTable_module_default.end),
						style: column.width ? { width: column.width } : void 0,
						"aria-sort": direction === "asc" ? "ascending" : direction === "desc" ? "descending" : void 0,
						children: column.sortable ? /* @__PURE__ */ jsxs("button", {
							type: "button",
							className: cx(DataTable_module_default.sortButton, direction && DataTable_module_default.sorted),
							onClick: () => setSort(nextSort(sort, column.id)),
							children: [column.header, /* @__PURE__ */ jsx(Icon, {
								path: direction === "asc" ? ICONS.sortAsc : direction === "desc" ? ICONS.sortDesc : ICONS.sortNone,
								className: DataTable_module_default.sortIcon
							})]
						}) : column.header
					}, column.id);
				}),
				renderEditor && /* @__PURE__ */ jsx("th", {
					scope: "col",
					className: DataTable_module_default.expandCell,
					children: /* @__PURE__ */ jsx("span", {
						className: DataTable_module_default.srOnly,
						children: labels.openRow
					})
				})
			] }) }), /* @__PURE__ */ jsxs("tbody", { children: [pageRows.length === 0 && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
				colSpan: colCount,
				className: DataTable_module_default.empty,
				children: labels.empty
			}) }), pageRows.map((row) => {
				const rowId = getRowId(row);
				const selected = selectedIds.includes(rowId);
				const expanded = expandedRow !== void 0 && expandedId === rowId;
				return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("tr", {
					className: cx(DataTable_module_default.row, renderEditor && DataTable_module_default.clickable),
					"data-selected": selected || void 0,
					"data-expanded": expanded || void 0,
					onClick: (event) => onRowClick(event, rowId),
					children: [
						selectable && /* @__PURE__ */ jsx("td", {
							className: DataTable_module_default.checkCell,
							children: /* @__PURE__ */ jsx(Checkbox, {
								checked: selected,
								label: labels.selectRow,
								onChange: () => toggleRow(rowId)
							})
						}),
						columns.map((column, index) => index === 0 ? /* @__PURE__ */ jsx("th", {
							scope: "row",
							className: cx(DataTable_module_default.td, DataTable_module_default.primary, column.align === "end" && DataTable_module_default.end),
							children: cellContent(column, row)
						}, column.id) : /* @__PURE__ */ jsx("td", {
							className: cx(DataTable_module_default.td, column.align === "end" && DataTable_module_default.end),
							children: cellContent(column, row)
						}, column.id)),
						renderEditor && /* @__PURE__ */ jsx("td", {
							className: DataTable_module_default.expandCell,
							children: /* @__PURE__ */ jsx("button", {
								type: "button",
								className: DataTable_module_default.expandButton,
								"aria-expanded": expanded,
								"aria-controls": expanded && !isMobile ? editorId : void 0,
								"aria-label": labels.openRow,
								onClick: () => toggleEditor(rowId),
								children: /* @__PURE__ */ jsx(Icon, {
									path: ICONS.chevronRight,
									className: DataTable_module_default.expandIcon
								})
							})
						})
					]
				}), expanded && !isMobile && /* @__PURE__ */ jsx("tr", {
					className: DataTable_module_default.editorRow,
					children: /* @__PURE__ */ jsx("td", {
						colSpan: colCount,
						children: /* @__PURE__ */ jsx("div", {
							id: editorId,
							className: cx(DataTable_module_default.editor, selectable && DataTable_module_default.editorIndented),
							role: "region",
							"aria-label": labels.editorTitle,
							children: editor
						})
					})
				})] }, rowId);
			})] })]
		})
	});
	const cards = /* @__PURE__ */ jsxs("ul", {
		className: DataTable_module_default.cards,
		"aria-label": label,
		"aria-busy": loading || void 0,
		children: [pageRows.length === 0 && /* @__PURE__ */ jsx("li", {
			className: DataTable_module_default.empty,
			children: labels.empty
		}), pageRows.map((row) => {
			const rowId = getRowId(row);
			const selected = selectedIds.includes(rowId);
			const title = primaryColumn ? cellContent(primaryColumn, row) : rowId;
			return /* @__PURE__ */ jsxs("li", {
				className: cx(DataTable_module_default.card, renderEditor && DataTable_module_default.clickable),
				"data-selected": selected || void 0,
				onClick: (event) => onRowClick(event, rowId),
				children: [/* @__PURE__ */ jsxs("div", {
					className: DataTable_module_default.cardHeader,
					children: [selectable && /* @__PURE__ */ jsx(Checkbox, {
						checked: selected,
						label: labels.selectRow,
						onChange: () => toggleRow(rowId)
					}), renderEditor ? /* @__PURE__ */ jsxs("button", {
						type: "button",
						className: DataTable_module_default.cardTitleButton,
						"aria-haspopup": "dialog",
						onClick: () => toggleEditor(rowId),
						children: [/* @__PURE__ */ jsx("span", {
							className: DataTable_module_default.cardTitle,
							children: title
						}), /* @__PURE__ */ jsx(Icon, { path: ICONS.chevronRight })]
					}) : /* @__PURE__ */ jsx("span", {
						className: DataTable_module_default.cardTitle,
						children: title
					})]
				}), /* @__PURE__ */ jsx("dl", {
					className: cx(DataTable_module_default.cardFields, selectable && DataTable_module_default.cardFieldsIndented),
					children: columns.slice(1).map((column) => column.hideOnMobile ? null : /* @__PURE__ */ jsxs("div", {
						className: DataTable_module_default.cardField,
						children: [/* @__PURE__ */ jsx("dt", { children: column.header }), /* @__PURE__ */ jsx("dd", { children: cellContent(column, row) })]
					}, column.id))
				})]
			}, rowId);
		})]
	});
	const pagination = /* @__PURE__ */ jsxs("div", {
		className: DataTable_module_default.footer,
		children: [
			/* @__PURE__ */ jsxs("label", {
				className: DataTable_module_default.pageSize,
				children: [labels.rowsPerPage, /* @__PURE__ */ jsx("select", {
					className: DataTable_module_default.select,
					value: pageSize,
					onChange: (event) => setPageSize(Number(event.target.value)),
					children: [.../* @__PURE__ */ new Set([...pageSizeOptions, pageSize])].sort((a, b) => a - b).map((size) => /* @__PURE__ */ jsx("option", {
						value: size,
						children: size
					}, size))
				})]
			}),
			/* @__PURE__ */ jsx("span", {
				className: DataTable_module_default.range,
				children: labels.range(firstRow, lastRow, total)
			}),
			/* @__PURE__ */ jsxs("nav", {
				className: DataTable_module_default.pages,
				"aria-label": labels.pagination,
				children: [
					/* @__PURE__ */ jsx("button", {
						type: "button",
						className: DataTable_module_default.pageButton,
						"aria-label": labels.previousPage,
						disabled: currentPage <= 1,
						onClick: () => goToPage(currentPage - 1),
						children: /* @__PURE__ */ jsx(Icon, { path: ICONS.chevronLeft })
					}),
					/* @__PURE__ */ jsx("span", {
						className: DataTable_module_default.pageOf,
						children: labels.pageOf(currentPage, pageCount)
					}),
					pageItems(currentPage, pageCount).map((item, index) => item === "…" ? /* @__PURE__ */ jsx("span", {
						className: DataTable_module_default.pageGap,
						"aria-hidden": "true",
						children: "…"
					}, `gap-${index}`) : /* @__PURE__ */ jsx("button", {
						type: "button",
						className: DataTable_module_default.pageNumber,
						"aria-label": labels.page(item),
						"aria-current": item === currentPage ? "page" : void 0,
						onClick: () => goToPage(item),
						children: item
					}, item)),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						className: DataTable_module_default.pageButton,
						"aria-label": labels.nextPage,
						disabled: currentPage >= pageCount,
						onClick: () => goToPage(currentPage + 1),
						children: /* @__PURE__ */ jsx(Icon, { path: ICONS.chevronRight })
					})
				]
			})
		]
	});
	return /* @__PURE__ */ jsxs("div", {
		className: cx(DataTable_module_default.root, loading && DataTable_module_default.loading, className),
		children: [
			toolbar,
			bulkBar,
			table,
			cards,
			pagination,
			renderEditor && /* @__PURE__ */ jsx(RadixDialog.Root, {
				open: isMobile && expandedRow !== void 0,
				onOpenChange: (open) => {
					if (!open) setExpandedId(null);
				},
				children: /* @__PURE__ */ jsx(RadixDialog.Portal, { children: /* @__PURE__ */ jsxs(RadixDialog.Content, {
					className: DataTable_module_default.panel,
					"aria-describedby": void 0,
					children: [/* @__PURE__ */ jsxs("div", {
						className: DataTable_module_default.panelHeader,
						children: [/* @__PURE__ */ jsx(RadixDialog.Close, {
							className: DataTable_module_default.panelClose,
							"aria-label": labels.closeEditor,
							children: /* @__PURE__ */ jsx(Icon, { path: ICONS.close })
						}), /* @__PURE__ */ jsxs("div", {
							className: DataTable_module_default.panelTitles,
							children: [/* @__PURE__ */ jsx("span", {
								className: DataTable_module_default.panelEyebrow,
								children: labels.editorTitle
							}), /* @__PURE__ */ jsx(RadixDialog.Title, {
								className: DataTable_module_default.panelTitle,
								children: expandedRow !== void 0 && (editorTitle ? editorTitle(expandedRow) : primaryColumn ? cellContent(primaryColumn, expandedRow) : null)
							})]
						})]
					}), /* @__PURE__ */ jsx("div", {
						className: DataTable_module_default.panelBody,
						children: isMobile ? editor : null
					})]
				}) })
			})
		]
	});
}
export { DataTable };

//# sourceMappingURL=DataTable.js.map