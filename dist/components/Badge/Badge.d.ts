import type { HTMLAttributes } from "react";
export type BadgeVariant = "neutral" | "accent" | "success" | "danger" | "outline";
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    /** Color of the badge. @default "neutral" */
    variant?: BadgeVariant;
    /** Shows a small colored dot before the label. @default false */
    dot?: boolean;
}
/** Small status pill, e.g. "En cours" or "Terminé" in a table cell. */
export declare function Badge({ variant, dot, className, children, ...rest }: BadgeProps): import("react").JSX.Element;
