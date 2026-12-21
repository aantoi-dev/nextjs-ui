import type { ReactNode } from "react";
/**
 * How a point is marked. `highlight`: a diamond, e.g. a personal record.
 * `warning`: a larger dot in the warning colour, e.g. a value over a limit.
 */
export type LineChartTone = "default" | "highlight" | "warning";
export interface LineChartDatum {
    /** Short label on the x axis, e.g. "24 nov.". */
    label: string;
    value: number;
    /** Long label in the tooltip, e.g. "Semaine du 24 nov.". @default label */
    title?: string;
    tone?: LineChartTone;
}
export interface LineChartReference {
    value: number;
    /** Shown at the right end of the line. */
    label?: string;
}
export interface LineChartBand {
    from: number;
    to: number;
}
export interface LineChartInset {
    /** Room for the y axis labels. @default 44 */
    left?: number;
    /** Room after the last point. @default 14, or 96 with `endLabel` */
    right?: number;
}
export interface LineChartProps {
    data: LineChartDatum[];
    /** Accessible name, e.g. "1RM estimé du squat par semaine". */
    label: string;
    /** Height of the plot. @default 288 */
    height?: number;
    /** Value range. @default rounded around the data */
    domain?: [number, number];
    /** Y axis ticks. @default about 5 round values over the domain */
    ticks?: number[];
    /** Formats tick labels and tooltip values. @default French number, one decimal */
    formatValue?: (value: number) => string;
    /** Unit added after values in the tooltip and the end label, e.g. "kg". */
    unit?: string;
    /** Colour of the line and its dots. @default the chart line colour of the theme */
    color?: string;
    /** Light wash under the line. @default true */
    area?: boolean;
    /** Dot on every point, not only on highlighted ones. @default false */
    showPoints?: boolean;
    /** Shaded horizontal band, e.g. a target zone. */
    band?: LineChartBand;
    /** Dashed horizontal lines, e.g. a limit. */
    references?: LineChartReference[];
    /** Writes the last value after the line, with this caption below it (e.g. "Record"). */
    endLabel?: boolean | {
        caption?: string;
    };
    /** X axis labels under the plot. @default true */
    showXAxis?: boolean;
    /** Margins of the plot, to line it up with another chart. */
    inset?: LineChartInset;
    /** Tooltip content of a point. @default its title and value */
    renderTooltip?: (datum: LineChartDatum, index: number) => ReactNode;
    /** Text read by screen readers for a point. @default "title : value unit" */
    describePoint?: (datum: LineChartDatum, index: number) => string;
    /** How to explore the chart with a screen reader. */
    accessibilityHint?: string;
}
/** Line chart over categories (weeks, sessions…), explored with a finger. */
export declare function LineChart({ data, label, height, domain, ticks: ticksProp, formatValue, unit, color, area, showPoints, band, references, endLabel, showXAxis, inset, renderTooltip, describePoint, accessibilityHint, }: LineChartProps): import("react").JSX.Element;
