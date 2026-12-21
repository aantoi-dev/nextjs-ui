import type { ComponentPropsWithRef, ReactNode } from "react";
export interface SparkCardProps extends Omit<ComponentPropsWithRef<"button">, "title" | "value"> {
    /** Name of the series, e.g. "Squat". Also the button's accessible name. */
    title: ReactNode;
    /** Current figure, already formatted, e.g. "112,5". */
    value: ReactNode;
    /** Unit after the figure, e.g. "kg". */
    unit?: ReactNode;
    /** A `Delta`, or any line under the figure. */
    delta?: ReactNode;
    /** Values of the sparkline, oldest first. */
    values: number[];
    /** The card is the one shown in detail (aria-pressed). @default false */
    selected?: boolean;
    /** Tag shown at the top right while selected. @default "Affiché" */
    selectedLabel?: ReactNode;
}
/**
 * Card with a figure and its sparkline, used as a toggle button that picks the
 * series shown in a larger chart. Server-compatible.
 */
export declare function SparkCard({ title, value, unit, delta, values, selected, selectedLabel, className, type, ...rest }: SparkCardProps): import("react").JSX.Element;
