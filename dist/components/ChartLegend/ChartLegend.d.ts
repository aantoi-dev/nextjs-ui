import type { HTMLAttributes } from "react";
export type ChartLegendShape = "square" | "diamond" | "dot" | "line" | "dashed";
export interface ChartLegendItem {
    label: string;
    /** Any CSS colour. @default the chart colour at the item's position */
    color?: string;
    /** @default "square" */
    shape?: ChartLegendShape;
}
export interface ChartLegendProps extends HTMLAttributes<HTMLUListElement> {
    items: ChartLegendItem[];
}
/** Keys of a chart: a coloured mark beside each name. Server-compatible. */
export declare function ChartLegend({ items, className, ...rest }: ChartLegendProps): import("react").JSX.Element;
