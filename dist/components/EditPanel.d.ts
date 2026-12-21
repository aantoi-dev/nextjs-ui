import { type ReactNode } from "react";
export interface EditPanelLabels {
    close: string;
    unsavedTitle: string;
    unsavedDescription: string;
    discard: string;
    keepEditing: string;
}
export interface EditPanelProps {
    open: boolean;
    /** Called when the panel closes, after any unsaved-changes confirmation. */
    onOpenChange: (open: boolean) => void;
    title: string;
    eyebrow?: string;
    description?: string;
    /** The form has unsaved changes: closing first shows a confirmation banner. */
    dirty?: boolean;
    /** Called when the user confirms leaving without saving, before the panel closes. */
    onDiscard?: () => void;
    /** Saving in progress: the panel cannot be closed and its fields are inert. */
    submitting?: boolean;
    /**
     * Buttons that stay at the bottom, sharing the width. `close` goes through the
     * confirmation: give it to the Cancel button (the web's `EditPanelClose`).
     */
    footer?: (close: () => void) => ReactNode;
    children?: ReactNode;
    /** Texts of the panel, French by default. */
    labels?: Partial<EditPanelLabels>;
}
/** Full-screen panel that slides up to hold a form, as @vulcan/ui does on phones. */
export declare function EditPanel({ open, onOpenChange, title, eyebrow, description, dirty, onDiscard, submitting, footer, children, labels: labelsProp, }: EditPanelProps): import("react").JSX.Element;
