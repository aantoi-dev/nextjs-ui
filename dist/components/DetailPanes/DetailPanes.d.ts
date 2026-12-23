import * as RadixTabs from "@radix-ui/react-tabs";
import type { ComponentPropsWithRef, ReactNode } from "react";
export interface DetailPane {
    value: string;
    /** Tab label, and column title when the panes sit side by side. */
    label: string;
    content: ReactNode;
    /** Share of the width when side by side. @default 1 */
    grow?: number;
}
export interface DetailPanesProps extends Omit<ComponentPropsWithRef<typeof RadixTabs.Root>, "children" | "orientation"> {
    panes: DetailPane[];
    /** Accessible name of the tab list, e.g. "Détail du développé couché". */
    label: string;
    /** Heading level of the column titles. @default 4 */
    level?: 3 | 4 | 5;
}
/**
 * A few sections of detail, e.g. inside an open `ExpandableCard`: side by side
 * when their container is at least 40rem wide, otherwise behind segmented tabs.
 * Every pane stays mounted, so what is typed in one survives a tab change.
 */
export declare function DetailPanes({ panes, label, level, defaultValue, className, ...props }: DetailPanesProps): import("react").JSX.Element;
