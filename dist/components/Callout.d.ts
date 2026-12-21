import type { ReactNode } from "react";
import { type StyleProp, type ViewStyle } from "react-native";
export type CalloutTone = "info" | "success" | "warning" | "danger";
export interface CalloutProps {
    /** @default "info" */
    tone?: CalloutTone;
    /** Bold lead-in, e.g. "Fatigue en hausse.". */
    title?: string;
    /** `status` announces it when it appears after an action. @default "note" */
    role?: "note" | "status" | "alert";
    /** Under the text, e.g. a button. */
    action?: ReactNode;
    style?: StyleProp<ViewStyle>;
    children?: ReactNode;
}
/** Short message set apart from the content. The colour always comes with an icon. */
export declare function Callout({ tone, title, role, action, style, children, }: CalloutProps): import("react").JSX.Element;
