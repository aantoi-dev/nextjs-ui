import { type ReactNode } from "react";
import type { IconComponent } from "./Icon";
export interface TabsListProps {
    value: string;
    onValueChange: (value: string) => void;
    /** Accessible name of the tab list, e.g. "Semaines". */
    label: string;
    children: ReactNode;
}
/**
 * Row of underlined tabs. It scrolls sideways when it does not fit, and keeps the chosen
 * tab in view. On the web, `Tabs` holds the value; here the list does, since the content
 * is ordinary React: render what the value asks for.
 */
export declare function TabsList({ value, onValueChange, label, children }: TabsListProps): import("react").JSX.Element;
export interface TabsTriggerProps {
    value: string;
    /** Small icon before the label, e.g. a check for a finished step. */
    icon?: IconComponent;
    /** Accessible name, when the label is short, e.g. "S2". */
    label?: string;
    testID?: string;
    children: string;
}
export declare function TabsTrigger({ value, icon: Icon, label, testID, children }: TabsTriggerProps): import("react").JSX.Element;
