import * as RadixDialog from "@radix-ui/react-dialog";
import { type FormEvent, type ReactNode } from "react";
export type EditPanelSize = "sm" | "md" | "lg";
export interface EditPanelLabels {
    close: string;
    unsavedTitle: string;
    unsavedDescription: string;
    discard: string;
    keepEditing: string;
    saving: string;
}
export interface EditPanelProps {
    /** Whether the panel is open (controlled). */
    open?: boolean;
    defaultOpen?: boolean;
    /** Called when the panel opens or closes, after any unsaved-changes confirmation. */
    onOpenChange?: (open: boolean) => void;
    /** Element that opens the panel (rendered as is, e.g. a Button). */
    trigger?: ReactNode;
    /** Panel title, always visible in the header. */
    title: ReactNode;
    /** Small text above the title, e.g. "Modifier le projet". */
    eyebrow?: ReactNode;
    /** Line under the title. */
    description?: ReactNode;
    /** Width on larger screens: sm 24rem, md 32rem, lg 48rem. Full screen on phones. @default "md" */
    size?: EditPanelSize;
    /**
     * The form has unsaved changes: closing (Escape, click outside, close button,
     * `EditPanelClose`) first shows a confirmation banner.
     */
    dirty?: boolean;
    /** Called when the user confirms leaving without saving, before the panel closes. */
    onDiscard?: () => void;
    /**
     * Saving in progress: the panel cannot be closed and its fields and buttons are
     * disabled. Give your submit button `loading` to show the spinner.
     */
    submitting?: boolean;
    /**
     * Wraps the body and the footer in a `<form>` with this submit handler, so a
     * `type="submit"` button in the footer submits the fields of the body.
     */
    onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
    /**
     * Turns off the browser's own validation of that form (`noValidate`), for forms
     * that validate in JavaScript and show their own messages. Needs `onSubmit`.
     * @default false
     */
    noValidate?: boolean;
    /** Action buttons, in a footer that stays at the bottom while the body scrolls. */
    footer?: ReactNode;
    /** Panel body, typically the form fields. */
    children?: ReactNode;
    /** Texts of the panel, French by default. */
    labels?: Partial<EditPanelLabels>;
    className?: string;
}
/** Closes the panel, going through the unsaved-changes confirmation. Use `asChild` for your own button. */
export declare const EditPanelClose: import("react").ForwardRefExoticComponent<RadixDialog.DialogCloseProps & import("react").RefAttributes<HTMLButtonElement>>;
/**
 * Modal panel that slides in from the right to hold a form: fixed header and
 * footer, scrolling body, unsaved-changes confirmation and a locked saving state.
 * Full screen on phones (below 48rem).
 */
export declare function EditPanel({ open: openProp, defaultOpen, onOpenChange, trigger, title, eyebrow, description, size, dirty, onDiscard, submitting, onSubmit, noValidate, footer, children, labels: labelsProp, className, }: EditPanelProps): import("react").JSX.Element;
