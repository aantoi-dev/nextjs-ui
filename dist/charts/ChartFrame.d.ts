import { type ReactNode } from "react";
export interface ChartTooltip {
    /** Anchor point, inside the frame. */
    x: number;
    y: number;
    content: ReactNode;
    /** What screen readers say when the point becomes active. */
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
    height: number;
    /** Number of categories the cursor moves through. */
    count: number;
    /** Category under an x coordinate, for a plot of this width. */
    indexAt: (x: number, width: number) => number;
    render: (size: Size, active: number | null) => ChartRender;
}
export interface Size {
    width: number;
    height: number;
}
/** Beside the point, on the side with room; kept inside the frame either way. */
export declare function placeTooltip(anchor: {
    x: number;
    y: number;
}, tip: Size, frame: Size): {
    left: number;
    top: number;
};
/**
 * Shared shell of the charts: measures itself, draws at its real size, follows the finger
 * and shows the tooltip. The tooltip stays after the finger leaves; a tap on the same point
 * closes it. For screen readers it is one adjustable element: swiping up or down moves from
 * point to point and reads each one.
 */
export declare function ChartFrame({ label, hint, height, count, indexAt, render }: ChartFrameProps): import("react").JSX.Element;
/** First line of a tooltip. */
export declare function TooltipTitle({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
