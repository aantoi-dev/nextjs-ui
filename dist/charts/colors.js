// src/charts/colors.ts
/** Default colour of the series at `index`: the chart palette, in its fixed order. */
function chartColor(index) {
	return `var(--vulcan-chart-${index % 8 + 1})`;
}
export { chartColor };

//# sourceMappingURL=colors.js.map