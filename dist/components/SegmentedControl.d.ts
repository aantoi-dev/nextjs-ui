import { type StyleProp, type ViewStyle } from "react-native";
export type SegmentedControlSize = "sm" | "md" | "lg";
export interface SegmentedControlOption {
    value: string;
    label: string;
    disabled?: boolean;
}
export interface SegmentedControlProps {
    options: SegmentedControlOption[];
    value: string;
    onValueChange: (value: string) => void;
    /** Name of the group, always given for screen readers. */
    label: string;
    /** Keeps the label for screen readers only. @default false */
    hideLabel?: boolean;
    /** Height: sm 34, md 40, lg 44 (touch). @default "md" */
    size?: SegmentedControlSize;
    /** Takes the whole width, options sharing it equally. @default false */
    fullWidth?: boolean;
    disabled?: boolean;
    style?: StyleProp<ViewStyle>;
}
/** A few mutually exclusive choices shown side by side, e.g. a period. */
export declare function SegmentedControl({ options, value, onValueChange, label, hideLabel, size, fullWidth, disabled, style, }: SegmentedControlProps): import("react").JSX.Element;
