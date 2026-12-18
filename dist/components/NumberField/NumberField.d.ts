import { type ComponentPropsWithRef, type ReactNode } from "react";
export type NumberFieldSize = "sm" | "md" | "lg";
export interface NumberFieldProps extends Omit<ComponentPropsWithRef<"input">, "size" | "type"> {
    /** Label of the field, always given for screen readers. */
    label: ReactNode;
    /** Keeps the label for screen readers only, e.g. in a row with column headers. @default false */
    hideLabel?: boolean;
    /** Unit shown inside the field on the right, e.g. "kg" or "s". */
    suffix?: ReactNode;
    /** Height: sm 2rem, md 2.5rem, lg 2.75rem (touch). @default "md" */
    size?: NumberFieldSize;
    /** Class of the wrapper (the `className` prop targets the <input>). */
    wrapperClassName?: string;
}
/**
 * Compact numeric field: monospaced digits, a unit on the right and the
 * expected value as a grey placeholder. Uses a text input with
 * `inputMode="decimal"` so phones show a number pad and "8,5" is accepted:
 * parse the value yourself. Client component.
 */
export declare function NumberField({ label, hideLabel, suffix, size, id, className, wrapperClassName, inputMode, ...props }: NumberFieldProps): import("react").JSX.Element;
