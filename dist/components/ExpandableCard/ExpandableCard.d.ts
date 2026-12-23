import { type HTMLAttributes, type ReactNode } from "react";
export interface ExpandableCardGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
    /** `value` of the open card (controlled); `""` when all are closed. */
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** Narrowest a column may get before the grid drops one. @default "18rem" */
    minColumnWidth?: string;
}
/**
 * Grid of `ExpandableCard`s, one open at a time. The open card takes the whole
 * row; the closed ones fill the rows around it. One column on narrow screens.
 */
export declare function ExpandableCardGroup({ value: controlled, defaultValue, onValueChange, minColumnWidth, className, style, ...rest }: ExpandableCardGroupProps): import("react").JSX.Element;
export interface ExpandableCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
    /** Identifies the card inside an `ExpandableCardGroup`. */
    value?: string;
    /** Open state outside a group (controlled). */
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Name of the card, e.g. the exercise. */
    title: ReactNode;
    /** Line under the title, e.g. "4 × 8 · 60 kg". */
    description?: ReactNode;
    /** Element before the title, e.g. a `ProgressRing`. */
    start?: ReactNode;
    /** Element before the chevron, e.g. a `Badge`. */
    end?: ReactNode;
    /**
     * Shown under the header while the card is closed, e.g. the last result and
     * a `Sparkline`. It is part of the button: use inline content only.
     */
    summary?: ReactNode;
    /** Heading level wrapping the button. @default 3 */
    level?: 2 | 3 | 4;
    /** Detail shown when the card is open. */
    children?: ReactNode;
}
/**
 * Card whose header is a button that opens its detail below. Alone, or inside
 * an `ExpandableCardGroup` to get a grid with one card open at a time.
 * The detail is only rendered while open.
 */
export declare function ExpandableCard({ value, open: openProp, defaultOpen, onOpenChange, title, description, start, end, summary, level, className, children, ...rest }: ExpandableCardProps): import("react").JSX.Element;
