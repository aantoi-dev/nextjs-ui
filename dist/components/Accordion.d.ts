import { type ReactNode } from "react";
import { type StyleProp, type ViewStyle } from "react-native";
export interface AccordionProps {
    /** Open item (controlled); `""` when all are closed. */
    value?: string;
    /** @default "" */
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** e.g. `{ flex: 1 }` around a virtualised list. */
    style?: StyleProp<ViewStyle>;
    children: ReactNode;
}
/** Cards that fold and unfold, one open at a time. */
export declare function Accordion({ value, defaultValue, onValueChange, style, children, }: AccordionProps): import("react").JSX.Element;
/** One card. Also works in a virtualised list, whose rows get the state from the context. */
export declare function AccordionItem({ value, style, children, }: {
    value: string;
    style?: StyleProp<ViewStyle>;
    children: ReactNode;
}): import("react").JSX.Element;
export interface AccordionTriggerProps {
    /** Element at the start of the header, e.g. a status icon. */
    start?: ReactNode;
    /** Element before the chevron, e.g. a `Badge`. */
    end?: ReactNode;
    /** Accessible name, when the texts of the header read badly one after another. */
    label?: string;
    testID?: string;
    children: ReactNode;
}
export declare function AccordionTrigger({ start, end, label, testID, children }: AccordionTriggerProps): import("react").JSX.Element;
/** Content of the card: not rendered at all while folded, so a long list stays light. */
export declare function AccordionContent({ style, children, }: {
    style?: StyleProp<ViewStyle>;
    children: ReactNode;
}): import("react").JSX.Element | null;
