import { type ReactNode } from "react";
import { type StyleProp, type ViewStyle } from "react-native";
import { type IconComponent } from "./Icon";
export type ToastTone = "success" | "info" | "danger";
export interface ToastProps {
    open: boolean;
    /** Called when the toast goes away on its own, or when its action is pressed. */
    onOpenChange: (open: boolean) => void;
    message: string;
    /** @default "success" */
    tone?: ToastTone;
    /** One short action, e.g. "Annuler" to undo. */
    action?: {
        label: string;
        onPress: () => void;
    };
    /** Milliseconds on screen. With an action, give people time to reach it. @default 4000 */
    duration?: number;
    /** Space kept under it, e.g. the height of a tab bar. @default 0 */
    bottomOffset?: number;
}
/**
 * Short confirmation at the bottom of the screen, e.g. "3 médias supprimés". It is
 * announced to screen readers and goes away on its own. Put it last in the screen.
 */
export declare function Toast({ open, onOpenChange, message, tone, action, duration, bottomOffset, }: ToastProps): import("react").JSX.Element | null;
export interface EmptyStateProps {
    title: string;
    description?: string;
    icon?: IconComponent;
    /** Buttons, stacked at full width. */
    children?: ReactNode;
    style?: StyleProp<ViewStyle>;
}
/** What a screen shows when it has nothing yet, with the actions to start. */
export declare function EmptyState({ title, description, icon: Icon, children, style }: EmptyStateProps): import("react").JSX.Element;
