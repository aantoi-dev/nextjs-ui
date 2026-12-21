import type { ReactNode } from "react";
import { type StyleProp, type ViewStyle } from "react-native";
export interface ChartCardProps {
    title: string;
    /** Line under the title, e.g. what is measured. */
    description?: string;
    /** Under the title: legend, buttons (e.g. chart / table toggle). */
    actions?: ReactNode;
    /** Bottom of the card, e.g. a Callout. */
    footer?: ReactNode;
    style?: StyleProp<ViewStyle>;
    children: ReactNode;
}
/** Card holding a chart, with its title, actions and footer. */
export declare function ChartCard({ title, description, actions, footer, style, children, }: ChartCardProps): import("react").JSX.Element;
export type ChartLegendShape = "square" | "diamond" | "dot" | "line" | "dashed";
export interface ChartLegendItem {
    label: string;
    /** @default the chart colour at the item's position */
    color?: string;
    /** @default "square" */
    shape?: ChartLegendShape;
}
/** Keys of a chart: a coloured mark beside each name. */
export declare function ChartLegend({ items }: {
    items: ChartLegendItem[];
}): import("react").JSX.Element;
