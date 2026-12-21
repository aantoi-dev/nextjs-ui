export interface StackedBarCategory {
    /** Short label on the x axis, e.g. "24 nov.". */
    label: string;
    /** Long label in the tooltip, e.g. "Semaine du 24 nov.". @default label */
    title?: string;
}
export interface StackedBarSeries {
    /** Name in the legend and the tooltip. */
    name: string;
    /** One value per category, stacked from the baseline in series order. */
    values: number[];
    /** @default the next colour of `useTheme().chart.series` */
    color?: string;
}
export interface StackedBarChartProps {
    categories: StackedBarCategory[];
    series: StackedBarSeries[];
    /** Accessible name, e.g. "Tonnage par semaine et par groupe musculaire". */
    label: string;
    /** Height of the plot. @default 240 */
    height?: number;
    /** Top of the value axis. @default rounded above the highest total */
    max?: number;
    ticks?: number[];
    /** Formats tick labels and tooltip values. @default French number, one decimal */
    formatValue?: (value: number) => string;
    /** Unit added after values, e.g. "t". */
    unit?: string;
    /** Writes the total beside the last bar. @default false */
    showLastTotal?: boolean;
    /** Title of the total row in the tooltip. @default "Total" */
    totalLabel?: string;
    /** X axis labels under the plot. @default true */
    showXAxis?: boolean;
    /** Margins of the plot, to line it up with another chart. @default left 40, right 14 */
    inset?: {
        left?: number;
        right?: number;
    };
    /** Extra line at the bottom of the tooltip, e.g. the mean RPE of that week. */
    tooltipFooter?: (index: number) => string | undefined;
    /** How to explore the chart with a screen reader. */
    accessibilityHint?: string;
}
/** Stacked columns over categories, explored with a finger. */
export declare function StackedBarChart({ categories, series, label, height, max, ticks: ticksProp, formatValue, unit, showLastTotal, totalLabel, showXAxis, inset, tooltipFooter, accessibilityHint, }: StackedBarChartProps): import("react").JSX.Element;
