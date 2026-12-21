import type { SVGAttributes } from "react";
export interface SparklineProps extends Omit<SVGAttributes<SVGSVGElement>, "values"> {
    values: number[];
    /** Width in px. @default 110 */
    width?: number;
    /** Height in px. @default 44 */
    height?: number;
    /** Dot on the last value. @default true */
    markLast?: boolean;
    /** Accessible name. Without it the sparkline is decorative (hidden from screen readers). */
    label?: string;
}
/**
 * Small trend line without axes. Colour: `currentColor` for the line, the
 * accent for the last point. Server-compatible.
 */
export declare function Sparkline({ values, width, height, markLast, label, className, ...rest }: SparklineProps): import("react").JSX.Element;
