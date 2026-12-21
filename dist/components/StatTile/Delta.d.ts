import type { HTMLAttributes, ReactNode } from "react";
export type DeltaTrend = "up" | "down" | "flat";
/** Whether the change is good news. Only `positive` and `negative` are coloured. */
export type DeltaSentiment = "positive" | "negative" | "neutral";
export interface DeltaProps extends HTMLAttributes<HTMLSpanElement> {
    /** The change, signed, e.g. "+15 kg". */
    value: ReactNode;
    /** Draws an arrow. @default "flat" (no arrow) */
    trend?: DeltaTrend;
    /** @default "neutral" */
    sentiment?: DeltaSentiment;
    /** What it is compared with, in grey, e.g. "vs 3 mois précédents". */
    note?: ReactNode;
}
/** A change compared with a previous period. Server-compatible. */
export declare function Delta({ value, trend, sentiment, note, className, ...rest }: DeltaProps): import("react").JSX.Element;
