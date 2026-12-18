import { type ReactNode } from "react";
export type SelectSize = "sm" | "md" | "lg";
export interface SelectOption {
    /** Non-empty value. */
    value: string;
    /** Text shown in the list and in the button once chosen. */
    label: string;
    /** Second line, in the list only, e.g. "2 reps en réserve". */
    description?: string;
    disabled?: boolean;
}
export interface SelectProps {
    options: SelectOption[];
    /** Chosen value (controlled); `""` shows the placeholder. */
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** Label of the field, always given for screen readers. */
    label: ReactNode;
    /** Keeps the label for screen readers only. @default false */
    hideLabel?: boolean;
    /** Text shown in grey before a choice, e.g. the expected value. */
    placeholder?: ReactNode;
    /** Small title at the top of the list, e.g. "Effort perçu". */
    menuTitle?: ReactNode;
    /** Note at the right of the title, e.g. "cible 8". */
    menuHint?: ReactNode;
    /** Monospaced digits in the button and the list. @default false */
    mono?: boolean;
    /** Height: sm 2rem, md 2.5rem, lg 2.75rem (touch). @default "md" */
    size?: SelectSize;
    disabled?: boolean;
    required?: boolean;
    /** Form field name: a hidden input carries the value. */
    name?: string;
    id?: string;
    className?: string;
}
/**
 * Compact select (Radix Select): a button that opens a list of options with an
 * optional description each. Typing jumps to an option; arrows, Enter, Escape
 * work as in a native select. Client component.
 */
export declare function Select({ options, value, defaultValue, onValueChange, label, hideLabel, placeholder, menuTitle, menuHint, mono, size, disabled, required, name, id, className, }: SelectProps): import("react").JSX.Element;
