import { type ComponentPropsWithRef, type ReactNode } from "react";
export interface MessageComposerLabels {
    /** Accessible name of the text box. @default "Message" */
    input: string;
    /** @default "Écrire un message…" */
    placeholder: string;
    /** @default "Envoyer" */
    send: string;
    /** @default "Enregistrer la modification" */
    save: string;
    /** @default "Modification du message" */
    editing: string;
    /** @default "Annuler" */
    cancel: string;
    /** @default "Entrée pour envoyer · Maj + Entrée pour aller à la ligne" */
    hint: string;
}
export interface MessageComposerProps extends Omit<ComponentPropsWithRef<"form">, "onSubmit" | "children" | "defaultValue"> {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** Called with the trimmed text on Enter or the send button; empty text is ignored. */
    onSubmit: (text: string) => void;
    /** Editing an existing message: shows a banner with "Annuler", and a save button. */
    editing?: boolean;
    /** Called by "Annuler" and by Escape while editing. */
    onCancelEdit?: () => void;
    disabled?: boolean;
    /** Shows the keyboard hint under the box. @default true */
    showHint?: boolean;
    /** The box grows up to this many lines, then scrolls. @default 6 */
    maxRows?: number;
    /** Puts the cursor in the box when it appears and when editing starts. */
    autoFocus?: boolean;
    labels?: Partial<MessageComposerLabels>;
    /** Extra content before the box, e.g. an attachment button. */
    start?: ReactNode;
}
/**
 * Text box for a message: Enter sends, Shift + Enter breaks the line, and the box
 * grows with the text. While `editing`, a banner offers to cancel (Escape too).
 * The text is cleared after a send when the component holds its own value.
 */
export declare function MessageComposer({ value: valueProp, defaultValue, onValueChange, onSubmit, editing, onCancelEdit, disabled, showHint, maxRows, autoFocus, labels, start, className, ...props }: MessageComposerProps): import("react").JSX.Element;
