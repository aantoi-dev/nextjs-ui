import { type StyleProp, type ViewStyle } from "react-native";
export type ProgressSize = "sm" | "md";
export interface ProgressProps {
    /** Current value, clamped between 0 and `max`. */
    value: number;
    /** @default 100 */
    max?: number;
    /** Accessible name, e.g. "Séances validées". */
    label: string;
    /** Text read by screen readers, e.g. "2 sur 5". Defaults to a percentage. */
    valueText?: string;
    /** sm 4, md 6 tall. @default "md" */
    size?: ProgressSize;
    /** Turns green when `value` reaches `max`. @default true */
    successOnComplete?: boolean;
    style?: StyleProp<ViewStyle>;
}
/** Thin progress bar. */
export declare function Progress({ value, max, label, valueText, size, successOnComplete, style, }: ProgressProps): import("react").JSX.Element;
