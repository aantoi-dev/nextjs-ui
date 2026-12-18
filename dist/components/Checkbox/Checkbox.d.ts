import { type ComponentPropsWithRef, type ReactNode } from "react";
export type CheckboxShape = "square" | "round";
export type CheckboxSize = "sm" | "md" | "lg";
export interface CheckboxProps extends Omit<ComponentPropsWithRef<"input">, "size" | "type"> {
    /** Label, always given for screen readers. */
    label: ReactNode;
    /**
     * Keeps the label for screen readers only. The clickable area then grows to
     * 2.75rem around the box, for touch.
     * @default false
     */
    hideLabel?: boolean;
    /** `round` suits "done" toggles, e.g. a set of an exercise. @default "square" */
    shape?: CheckboxShape;
    /** Box size: sm 1rem, md 1.375rem, lg 1.625rem. @default "md" */
    size?: CheckboxSize;
    /** Class of the wrapper (the `className` prop targets the <input>). */
    wrapperClassName?: string;
}
/** Native checkbox with a custom box. Works in forms and with `checked` / `onChange`. */
export declare function Checkbox({ label, hideLabel, shape, size, id, className, wrapperClassName, ...props }: CheckboxProps): import("react").JSX.Element;
