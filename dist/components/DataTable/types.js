// src/components/DataTable/types.ts
var defaultLabels = {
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
	range: (from, to, total) => total === 0 ? "0 sur 0" : `${from}–${to} sur ${total}`,
	pageOf: (page, pageCount) => `Page ${page} sur ${pageCount}`,
	pagination: "Pagination",
	previousPage: "Page précédente",
	nextPage: "Page suivante",
	page: (page) => `Page ${page}`,
	empty: "Aucun résultat",
	filterPlaceholder: "Contient…"
};
export { defaultLabels };

//# sourceMappingURL=types.js.map