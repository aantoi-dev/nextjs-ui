import type { ReactNode } from "react";
export type DialogSize = "sm" | "md" | "lg";
export interface DialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description?: string;
    /** Widest width: sm 384, md 512, lg 768. @default "md" */
    size?: DialogSize;
    /** Accessible label of the close button. @default "Fermer" */
    closeLabel?: string;
    children?: ReactNode;
}
/** Modal panel, centred, e.g. to confirm a destructive action. */
export declare function Dialog({ open, onOpenChange, title, description, size, closeLabel, children, }: DialogProps): import("react").JSX.Element;
/** Right-aligned action row, at the bottom of a Dialog. */
export declare function DialogFooter({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
