import { type ComponentRef, type Ref } from "react";
import { TextInput, type StyleProp, type TextInputProps, type ViewStyle } from "react-native";
import type { IconComponent } from "./Icon";
export type InputSize = "sm" | "md" | "lg";
export interface InputProps extends Omit<TextInputProps, "style"> {
    /** Visible label, also the accessible name. */
    label?: string;
    /** Help text shown under the field (hidden when `error` is set). */
    hint?: string;
    /** Error message; marks the field invalid. */
    error?: string;
    /** @default "md" */
    size?: InputSize;
    /** Decorative icon at the start of the field, e.g. a magnifier. */
    startIcon?: IconComponent;
    required?: boolean;
    disabled?: boolean;
    /** Style of the wrapper. */
    style?: StyleProp<ViewStyle>;
    ref?: Ref<ComponentRef<typeof TextInput>>;
}
/** Text field with label, hint and error. */
export declare function Input({ label, hint, error, size, startIcon: StartIcon, required, disabled, style, onFocus, onBlur, multiline, ...props }: InputProps): import("react").JSX.Element;
