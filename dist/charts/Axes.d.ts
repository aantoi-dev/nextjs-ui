import type { Size } from "./ChartFrame";
import { type BandScale } from "./scale.generated";
/** Horizontal lines with their value on the left, and the category names below. */
export declare function Axes({ size: { width, height }, left, right, ticks, y, formatTick, labels, xs, }: {
    size: Size;
    left: number;
    right: number;
    ticks: number[];
    y: (value: number) => number;
    formatTick: (value: number) => string;
    /** Names under the plot; none when missing. */
    labels?: string[];
    xs: BandScale;
}): import("react").JSX.Element;
