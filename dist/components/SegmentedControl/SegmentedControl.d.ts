import { type ReactNode } from "react";
export type SegmentedControlSize = "sm" | "md" | "lg";
export interface SegmentedControlOption {
    value: string;
    label: ReactNode;
    disabled?: boolean;
}
export interface SegmentedControlProps {
    options: SegmentedControlOption[];
    /** Chosen value (controlled). */
    value?: string;
    /** @default the first option */
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** Name of the group, always given for screen readers. */
    label: ReactNode;
    /** Keeps the label for screen readers only. @default false */
    hideLabel?: boolean;
    /** Height: sm 2.125rem, md 2.5rem, lg 2.75rem (touch). @default "md" */
    size?: SegmentedControlSize;
    /** Takes the whole width, options sharing it equally. @default false */
    fullWidth?: boolean;
    /** Form field name. @default a generated one */
    name?: string;
    disabled?: boolean;
    className?: string;
}
/**
 * A few mutually exclusive choices shown side by side, e.g. a period. Built on
 * native radio buttons: Tab enters the group, arrow keys change the choice.
 */
export declare function SegmentedControl({ options, value: valueProp, defaultValue, onValueChange, label, hideLabel, size, fullWidth, name, disabled, className, }: SegmentedControlProps): import("react").JSX.Element;
