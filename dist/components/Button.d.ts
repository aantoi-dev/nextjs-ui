import type { ComponentRef, ReactNode, Ref } from "react";
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from "react-native";
import type { IconComponent } from "./Icon";
export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";
export interface ButtonProps extends Omit<PressableProps, "children" | "style"> {
    /** Visual style. @default "primary" */
    variant?: ButtonVariant;
    /** @default "md" */
    size?: ButtonSize;
    /** Shows a spinner, disables the button and tells it is busy. */
    loading?: boolean;
    /** Stretches the button to its container's width. */
    fullWidth?: boolean;
    startIcon?: IconComponent;
    endIcon?: IconComponent;
    /** Colour of the label, e.g. for a ghost button that destroys something. */
    tone?: "default" | "accent" | "danger";
    style?: StyleProp<ViewStyle>;
    ref?: Ref<ComponentRef<typeof Pressable>>;
    children: ReactNode;
}
/** Touch areas are at least 44 points tall, whatever the button's height. */
export declare const touchSlop: (height: number) => number;
export declare function Button({ variant, size, loading, fullWidth, startIcon: StartIcon, endIcon: EndIcon, tone, disabled, style, children, ...props }: ButtonProps): import("react").JSX.Element;
