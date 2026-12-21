import type { ReactNode } from "react";
import { type StyleProp, type ViewStyle } from "react-native";
export type BadgeVariant = "neutral" | "accent" | "success" | "danger" | "outline";
export interface BadgeProps {
    /** Color of the badge. @default "neutral" */
    variant?: BadgeVariant;
    /** Shows a small colored dot before the label. @default false */
    dot?: boolean;
    style?: StyleProp<ViewStyle>;
    children: ReactNode;
}
/** Small status pill, e.g. "En cours" or "Terminé". */
export declare function Badge({ variant, dot, style, children }: BadgeProps): import("react").JSX.Element;
