import type { ReactNode } from "react";
import { type StyleProp, type ViewStyle } from "react-native";
import { type Theme } from "../theme";
/** Label above a field, hint or error below. Shared by the form components. */
export declare function Field({ label, required, hint, error, style, children, }: {
    /** Not shown when the control already carries it for screen readers. */
    label?: string;
    required?: boolean;
    hint?: string;
    error?: string;
    style?: StyleProp<ViewStyle>;
    children: ReactNode;
}): import("react").JSX.Element;
/** Frame of a control: same border, focus halo and error colour everywhere. */
export declare const controlStyle: ({ colors }: Theme, state: {
    focused?: boolean;
    invalid?: boolean;
    disabled?: boolean;
}) => ViewStyle;
