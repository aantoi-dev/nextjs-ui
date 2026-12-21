import { type PressableProps } from "react-native";
export type CheckboxShape = "square" | "round";
export type CheckboxSize = "sm" | "md" | "lg";
export interface CheckboxProps extends Omit<PressableProps, "children" | "style" | "onPress" | "disabled"> {
    /** Label, always given for screen readers. */
    label: string;
    /** Keeps the label for screen readers only; the touch area is then 44 × 44. @default false */
    hideLabel?: boolean;
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    /** `round` suits "done" toggles, e.g. a set of an exercise. @default "square" */
    shape?: CheckboxShape;
    /** Box size: sm 16, md 22, lg 26. @default "md" */
    size?: CheckboxSize;
    invalid?: boolean;
    disabled?: boolean;
}
export declare function Checkbox({ label, hideLabel, checked, onCheckedChange, shape, size, invalid, disabled, ...props }: CheckboxProps): import("react").JSX.Element;
