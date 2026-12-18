import type { HTMLAttributes } from "react";
export type ProgressSize = "sm" | "md";
export interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, "role"> {
    /** Current value, clamped between 0 and `max`. */
    value: number;
    /** @default 100 */
    max?: number;
    /** Accessible name, e.g. "Séances validées". */
    label: string;
    /** Text read by screen readers, e.g. "2 sur 5". Defaults to a percentage. */
    valueText?: string;
    /** sm 0.25rem, md 0.375rem tall. @default "md" */
    size?: ProgressSize;
    /** Turns green when `value` reaches `max`. @default true */
    successOnComplete?: boolean;
}
/** Thin progress bar. Server-compatible. */
export declare function Progress({ value, max, label, valueText, size, successOnComplete, className, style, ...rest }: ProgressProps): import("react").JSX.Element;
