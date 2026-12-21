import type { ReactNode } from "react";
import { type StyleProp, type ViewStyle } from "react-native";
/**
 * Dimmed layer over the app. Pressing it, or Android's back button, calls `onClose`.
 * Shared by the dialog, the sheet of `Select` and the account menu.
 */
export declare function Overlay({ open, onClose, dimmed, style, children, }: {
    open: boolean;
    onClose: () => void;
    dimmed?: boolean;
    /** Where the content sits. */
    style: StyleProp<ViewStyle>;
    children: ReactNode;
}): import("react").JSX.Element;
