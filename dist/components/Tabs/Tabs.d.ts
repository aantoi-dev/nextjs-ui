import * as RadixTabs from "@radix-ui/react-tabs";
import type { ComponentPropsWithRef, ReactNode } from "react";
export type TabsProps = ComponentPropsWithRef<typeof RadixTabs.Root>;
/** Tabs root (Radix): `value` / `defaultValue` / `onValueChange`. Arrow keys move between tabs. */
export declare function Tabs({ className, ...props }: TabsProps): import("react").JSX.Element;
export interface TabsListProps extends ComponentPropsWithRef<typeof RadixTabs.List> {
    /** Accessible name of the tab list, e.g. "Semaines". */
    label: string;
}
/** Row of underlined tabs; scrolls sideways when it does not fit (phones). */
export declare function TabsList({ label, className, ...props }: TabsListProps): import("react").JSX.Element;
export interface TabsTriggerProps extends ComponentPropsWithRef<typeof RadixTabs.Trigger> {
    /** Small icon before the label, e.g. a check for a finished step. */
    icon?: ReactNode;
}
export declare function TabsTrigger({ icon, className, children, ...props }: TabsTriggerProps): import("react").JSX.Element;
export type TabsContentProps = ComponentPropsWithRef<typeof RadixTabs.Content>;
export declare function TabsContent({ className, ...props }: TabsContentProps): import("react").JSX.Element;
