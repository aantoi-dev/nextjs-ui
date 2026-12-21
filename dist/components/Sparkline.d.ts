export interface SparklineProps {
    values: number[];
    /** @default 110 */
    width?: number;
    /** @default 44 */
    height?: number;
    /** Dot on the last value. @default true */
    markLast?: boolean;
    /** Colour of the line. @default the muted text colour */
    color?: string;
}
/** Small trend line without axes. Decorative: write the figure beside it. */
export declare function Sparkline({ values, width, height, markLast, color, }: SparklineProps): import("react").JSX.Element;
