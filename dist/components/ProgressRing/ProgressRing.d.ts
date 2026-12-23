import type { HTMLAttributes } from "react";
export type ProgressRingSize = "sm" | "md";
export interface ProgressRingProps extends Omit<HTMLAttributes<HTMLSpanElement>, "role"> {
    /** Steps done, clamped between 0 and `max`. */
    value: number;
    /** Steps in all, e.g. the number of sets. */
    max: number;
    /**
     * Accessible name, e.g. "2 séries sur 4". Without it the ring is decorative
     * (hidden from screen readers): say the progress in nearby text instead.
     */
    label?: string;
    /** sm 2.25rem, md 2.5rem. @default "md" */
    size?: ProgressRingSize;
}
/**
 * Round progress counter: "value/max" inside a ring that fills with the
 * accent, then a green disc with a check once `value` reaches `max`.
 * Server-compatible.
 */
export declare function ProgressRing({ value, max, label, size, className, ...rest }: ProgressRingProps): import("react").JSX.Element;
