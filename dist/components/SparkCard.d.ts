import type { ReactNode } from "react";
import { type StyleProp, type ViewStyle } from "react-native";
export interface SparkCardProps {
    /** Name of the series, e.g. "Squat". */
    title: string;
    /** Current figure, already formatted, e.g. "112,5". */
    value: string;
    /** Unit after the figure, e.g. "kg". */
    unit?: string;
    /** A `Delta`, or any line under the figure. */
    delta?: ReactNode;
    /** Values of the sparkline, oldest first. */
    values: number[];
    /** The card is the one shown in detail. @default false */
    selected?: boolean;
    /** Tag shown at the top right while selected. @default "Affiché" */
    selectedLabel?: string;
    onPress: () => void;
    testID?: string;
    style?: StyleProp<ViewStyle>;
}
/** Card with a figure and its sparkline: a button that picks the series of a larger chart. */
export declare function SparkCard({ title, value, unit, delta, values, selected, selectedLabel, onPress, testID, style, }: SparkCardProps): import("react").JSX.Element;
