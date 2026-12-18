import * as RadixAccordion from "@radix-ui/react-accordion";
import type { ComponentPropsWithRef, ReactNode } from "react";
export interface AccordionProps extends Omit<ComponentPropsWithRef<typeof RadixAccordion.Root>, "type" | "value" | "defaultValue" | "onValueChange" | "collapsible"> {
    /** Open item (controlled); `""` when all are closed. */
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
}
/**
 * Stack of bordered cards that fold and unfold, one open at a time (Radix
 * Accordion, collapsible). Enter / Space toggle, arrow keys move between headers.
 */
export declare function Accordion({ className, ...props }: AccordionProps): import("react").JSX.Element;
export type AccordionItemProps = ComponentPropsWithRef<typeof RadixAccordion.Item>;
export declare function AccordionItem({ className, ...props }: AccordionItemProps): import("react").JSX.Element;
export interface AccordionTriggerProps extends ComponentPropsWithRef<typeof RadixAccordion.Trigger> {
    /** Element at the start of the header, e.g. a status icon. */
    start?: ReactNode;
    /** Element before the chevron, e.g. a `Badge`. */
    end?: ReactNode;
    /** Heading level wrapping the button. @default 3 */
    level?: 2 | 3 | 4;
}
export declare function AccordionTrigger({ start, end, level, className, children, ...props }: AccordionTriggerProps): import("react").JSX.Element;
export type AccordionContentProps = ComponentPropsWithRef<typeof RadixAccordion.Content>;
export declare function AccordionContent({ className, children, ...props }: AccordionContentProps): import("react").JSX.Element;
