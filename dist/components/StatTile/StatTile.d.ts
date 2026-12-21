import type { HTMLAttributes, ReactNode } from "react";
export type StatTileSize = "sm" | "md";
export interface StatTileProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    /** What is measured, e.g. "Tonnage soulevé". */
    label: ReactNode;
    /** The figure, already formatted, e.g. "158". */
    value: ReactNode;
    /** Unit after the figure, e.g. "t" or "/ 10". */
    unit?: ReactNode;
    /** Small icon before the label. */
    icon?: ReactNode;
    /** A `Delta`, or any line under the figure. */
    delta?: ReactNode;
    /** sm on phones (2 per row), md elsewhere. @default "md" */
    size?: StatTileSize;
}
/** Key figure with its label and change. Server-compatible. */
export declare function StatTile({ label, value, unit, icon, delta, size, className, ...rest }: StatTileProps): import("react").JSX.Element;
