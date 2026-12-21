/** Default colour of the series at `index`: the chart palette, in its fixed order. */
export function chartColor(index: number): string {
  return `var(--vulcan-chart-${(index % 8) + 1})`;
}
