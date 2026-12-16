import { type ComponentPropsWithRef, type ReactNode } from "react";
export type InputSize = "sm" | "md" | "lg";
export interface InputProps extends Omit<ComponentPropsWithRef<"input">, "size"> {
    /** Visible label, associated with the input. */
    label?: ReactNode;
    /** Help text shown under the field (hidden when `error` is set). */
    hint?: ReactNode;
    /** Error message; marks the field `aria-invalid`. */
    error?: ReactNode;
    /** @default "md" */
    size?: InputSize;
    /** Class applied to the wrapper element (the `className` prop targets the <input>). */
    wrapperClassName?: string;
}
/**
 * Text field with label, hint and error wired up for accessibility
 * (`aria-describedby`, `aria-invalid`). Client component.
 */
export declare function Input({ id, label, hint, error, size, className, wrapperClassName, required, "aria-describedby": ariaDescribedBy, ...props }: InputProps): import("react").JSX.Element;
