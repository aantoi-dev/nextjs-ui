import type { ReactNode } from "react";
import { type StyleProp, type ViewStyle } from "react-native";
import { type IconComponent } from "./Icon";
export type DeltaTrend = "up" | "down" | "flat";
/** Whether the change is good news. Only `positive` and `negative` are coloured. */
export type DeltaSentiment = "positive" | "negative" | "neutral";
export interface DeltaProps {
    /** The change, signed, e.g. "+15 kg". */
    value: string;
    /** Draws an arrow. @default "flat" (no arrow) */
    trend?: DeltaTrend;
    /** @default "neutral" */
    sentiment?: DeltaSentiment;
    /** What it is compared with, in grey, e.g. "vs 3 mois précédents". */
    note?: string;
}
/** A change compared with a previous period. */
export declare function Delta({ value, trend, sentiment, note }: DeltaProps): import("react").JSX.Element;
export interface StatTileProps {
    /** What is measured, e.g. "Tonnage soulevé". */
    label: string;
    /** The figure, already formatted, e.g. "158". */
    value: string;
    /** Unit after the figure, e.g. "t" or "/ 10". */
    unit?: string;
    icon?: IconComponent;
    /** A `Delta`, or any line under the figure. */
    delta?: ReactNode;
    style?: StyleProp<ViewStyle>;
}
/** Key figure with its label and change, at the web's phone size. */
export declare function StatTile({ label, value, unit, icon: Icon, delta, style }: StatTileProps): import("react").JSX.Element;
