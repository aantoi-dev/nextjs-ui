import { type HTMLAttributes, type ReactNode } from "react";
export interface ChartCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
    title: ReactNode;
    /** @default "h3" */
    titleAs?: "h2" | "h3" | "h4";
    /** Line under the title, e.g. what is measured. */
    description?: ReactNode;
    /** Top right: legend, buttons (e.g. chart / table toggle). Wraps under the title on phones. */
    actions?: ReactNode;
    /** Bottom of the card, e.g. a Callout. */
    footer?: ReactNode;
    children: ReactNode;
}
/** Card holding a chart, with its title, actions and footer. Server-compatible. */
export declare function ChartCard({ title, titleAs: Heading, description, actions, footer, children, className, ...rest }: ChartCardProps): import("react").JSX.Element;
