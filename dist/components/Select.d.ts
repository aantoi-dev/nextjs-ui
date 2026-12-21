import { type StyleProp, type ViewStyle } from "react-native";
export type SelectSize = "sm" | "md" | "lg";
export interface SelectOption {
    value: string;
    /** Text shown in the list and in the button once chosen. */
    label: string;
    /** Second text, in the list only, e.g. "2 reps en réserve". */
    description?: string;
    disabled?: boolean;
}
export interface SelectProps {
    options: SelectOption[];
    /** Chosen value; `""` shows the placeholder. */
    value: string;
    onValueChange: (value: string) => void;
    /** Label of the field, always given for screen readers. */
    label: string;
    /** Keeps the label for screen readers only. @default false */
    hideLabel?: boolean;
    /** Text shown in grey before a choice, e.g. the expected value. */
    placeholder?: string;
    /** Small title at the top of the list, e.g. "Effort perçu". @default label */
    menuTitle?: string;
    /** Note at the right of the title, e.g. "cible 8". */
    menuHint?: string;
    /** Monospaced digits in the button and the list. @default false */
    mono?: boolean;
    /** Height: sm 32, md 40, lg 44. @default "md" */
    size?: SelectSize;
    error?: string;
    disabled?: boolean;
    testID?: string;
    style?: StyleProp<ViewStyle>;
}
/** Button that opens the options in a sheet at the bottom of the screen. */
export declare function Select({ options, value, onValueChange, label, hideLabel, placeholder, menuTitle, menuHint, mono, size, error, disabled, testID, style, }: SelectProps): import("react").JSX.Element;
