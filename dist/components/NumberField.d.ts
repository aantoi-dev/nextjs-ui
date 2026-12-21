import { type StyleProp, type TextInputProps, type ViewStyle } from "react-native";
export type NumberFieldSize = "sm" | "md" | "lg";
export interface NumberFieldProps extends Omit<TextInputProps, "style"> {
    /** Label of the field, always given for screen readers. */
    label: string;
    /** Keeps the label for screen readers only, e.g. in a row with column headers. @default false */
    hideLabel?: boolean;
    /** Unit shown inside the field on the right, e.g. "kg" or "s". */
    suffix?: string;
    /** Height: sm 32, md 40, lg 44. @default "md" */
    size?: NumberFieldSize;
    invalid?: boolean;
    disabled?: boolean;
    style?: StyleProp<ViewStyle>;
}
/**
 * Compact numeric field: monospaced digits, a unit on the right and the expected value as
 * a grey placeholder. Opens the number pad; "8,5" is accepted: parse the value yourself.
 */
export declare function NumberField({ label, hideLabel, suffix, size, invalid, disabled, inputMode, onFocus, onBlur, style, ...props }: NumberFieldProps): import("react").JSX.Element;
