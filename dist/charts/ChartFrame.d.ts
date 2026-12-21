import { type CSSProperties, type ReactNode } from "react";
export interface ChartTooltip {
    /** Anchor point in px, inside the frame. */
    x: number;
    y: number;
    content: ReactNode;
    /** Plain text read by screen readers when the point becomes active. */
    text: string;
}
export interface ChartRender {
    svg: ReactNode;
    tooltip: ChartTooltip | null;
}
export interface ChartFrameProps {
    /** Accessible name of the chart. */
    label: string;
    /** Hint read after the name, e.g. how to move between points. */
    hint: string;
    /** CSS height of the plot. */
    height: string;
    /** Number of categories the cursor moves through. */
    count: number;
    /** Category under an x coordinate in px, for a plot of this width. */
    indexAt: (x: number, width: number) => number;
    render: (size: {
        width: number;
        height: number;
    }, active: number | null) => ChartRender;
    className?: string;
    style?: CSSProperties;
}
/**
 * Shared shell of the interactive charts: measures itself, draws the SVG at its
 * real size, follows the pointer and the arrow keys, shows the tooltip and
 * announces the active point.
 */
export declare function ChartFrame({ label, hint, height, count, indexAt, render, className, style, }: ChartFrameProps): import("react").JSX.Element;
