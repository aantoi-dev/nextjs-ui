import type { ComponentPropsWithRef, ReactNode } from "react";
export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";
export interface ButtonProps extends ComponentPropsWithRef<"button"> {
    /** Visual style. @default "primary" */
    variant?: ButtonVariant;
    /** @default "md" */
    size?: ButtonSize;
    /** Shows a spinner, disables the button and sets `aria-busy`. */
    loading?: boolean;
    /** Stretches the button to its container's width. */
    fullWidth?: boolean;
    /** Element rendered before the label. */
    startIcon?: ReactNode;
    /** Element rendered after the label. */
    endIcon?: ReactNode;
}
/**
 * Server-compatible button (no client-side state). Usable directly in
 * React Server Components; attach `onClick` from a client component.
 */
export declare function Button({ variant, size, loading, fullWidth, startIcon, endIcon, disabled, className, children, type, ...props }: ButtonProps): import("react").JSX.Element;
