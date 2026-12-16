import * as RadixDialog from "@radix-ui/react-dialog";
import type { ComponentPropsWithRef, ReactNode } from "react";
/** Root: controls open state (`open` / `onOpenChange` / `defaultOpen`). */
export declare const Dialog: import("react").FC<RadixDialog.DialogProps>;
/** Element that opens the dialog. Use `asChild` to render your own button. */
export declare const DialogTrigger: import("react").ForwardRefExoticComponent<RadixDialog.DialogTriggerProps & import("react").RefAttributes<HTMLButtonElement>>;
/** Element that closes the dialog. Use `asChild` to render your own button. */
export declare const DialogClose: import("react").ForwardRefExoticComponent<RadixDialog.DialogCloseProps & import("react").RefAttributes<HTMLButtonElement>>;
export type DialogSize = "sm" | "md" | "lg";
export interface DialogContentProps extends Omit<ComponentPropsWithRef<typeof RadixDialog.Content>, "title"> {
    /** Accessible title (required by screen readers). */
    title: ReactNode;
    /** Optional description under the title. */
    description?: ReactNode;
    /** @default "md" */
    size?: DialogSize;
    /** Hides the top-right close button. */
    hideCloseButton?: boolean;
    /** Accessible label of the close button. @default "Fermer" */
    closeLabel?: string;
    /** Portal container (defaults to document.body). */
    container?: HTMLElement | null;
}
/** Modal panel rendered in a portal, with overlay, focus trap and Escape-to-close. */
export declare function DialogContent({ title, description, size, hideCloseButton, closeLabel, container, className, children, ...props }: DialogContentProps): import("react").JSX.Element;
/** Right-aligned action row, typically at the bottom of a DialogContent. */
export declare function DialogFooter({ className, ...props }: ComponentPropsWithRef<"div">): import("react").JSX.Element;
