import type { DataTableFilterOption } from "./types";
export interface SelectFilterProps {
    header: string;
    options: DataTableFilterOption[];
    value: string[];
    onChange: (value: string[]) => void;
}
/** Toolbar chip with a checkbox menu of values. */
export declare function SelectFilter({ header, options, value, onChange }: SelectFilterProps): import("react").JSX.Element;
export interface TextFilterProps {
    header: string;
    value: string;
    placeholder: string;
    onChange: (value: string) => void;
}
/** Toolbar chip with a small text field. */
export declare function TextFilter({ header, value, placeholder, onChange }: TextFilterProps): import("react").JSX.Element;
