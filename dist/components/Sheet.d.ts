import type { ReactNode } from "react";
import type { IconComponent } from "./Icon";
export type SheetTone = "default" | "danger";
export interface SheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description?: string;
    /** Large round icon above a centred title, e.g. for a confirmation. */
    icon?: IconComponent;
    /** Colour of the icon. @default "default" */
    tone?: SheetTone;
    children?: ReactNode;
    /** Buttons pinned under the content, e.g. "Supprimer" and "Annuler". */
    footer?: ReactNode;
}
/**
 * Panel that rises from the bottom of the screen: a choice of actions (`SheetAction`),
 * a confirmation, a short list. Pressing outside, or Android's back button, closes it.
 */
export declare function Sheet({ open, onOpenChange, title, description, icon: Icon, tone, children, footer, }: SheetProps): import("react").JSX.Element;
export interface SheetActionProps {
    label: string;
    /** Second line, e.g. "Depuis Fichiers, iCloud Drive…". */
    description?: string;
    icon?: IconComponent;
    onPress: () => void;
    /** @default "default" */
    tone?: SheetTone;
    disabled?: boolean;
    testID?: string;
}
/** One choice in a `Sheet`: an icon in a tinted square, a label and a second line. */
export declare function SheetAction({ label, description, icon: Icon, onPress, tone, disabled, testID, }: SheetActionProps): import("react").JSX.Element;
