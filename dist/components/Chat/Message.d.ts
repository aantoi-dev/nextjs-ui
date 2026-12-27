import type { ComponentPropsWithRef, ReactNode } from "react";
export interface MessageAction {
    label: ReactNode;
    onSelect: () => void;
    icon?: ReactNode;
    /** Red styling, e.g. for "Supprimer". */
    variant?: "default" | "danger";
}
export interface MessageLabels {
    /** @default "modifié" */
    edited: string;
    /** @default "Message supprimé" */
    deleted: string;
    /** @default "En attente" */
    pending: string;
    /** @default "Vu" */
    seen: string;
    /** Name of the "…" button. @default "Actions sur le message" */
    actions: string;
}
export interface MessageProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
    /** Written by the current user: on the right, in the accent colour. */
    own?: boolean;
    /** Read before the text by screen readers, e.g. "Hugo" or "Toi". */
    author?: string;
    /** The text. A string has its web addresses turned into links. */
    children?: ReactNode;
    /** Shown under the bubble, e.g. "18:21". */
    time?: string;
    /** Machine-readable time of the `<time>` element, e.g. an ISO date. */
    dateTime?: string;
    /** Hides the time line, for the first messages of a group sent the same minute. @default true */
    showMeta?: boolean;
    edited?: boolean;
    /** Replaces the text with "Message supprimé". */
    deleted?: boolean;
    /** Written offline, not sent yet: faded, with "En attente". */
    pending?: boolean;
    /** Shows "Vu" under the message: give it to the last message the other person read. */
    seen?: boolean;
    /** Being edited in the composer: outlined. */
    editing?: boolean;
    /** Entries of the "…" menu shown when the message is hovered or focused (own messages). */
    actions?: MessageAction[];
    labels?: Partial<MessageLabels>;
}
/** One chat message as a bubble, with its time, "modifié", "En attente" or "Vu". */
export declare function Message({ own, author, children, time, dateTime, showMeta, edited, deleted, pending, seen, editing, actions, labels, className, ...props }: MessageProps): import("react").JSX.Element;
export interface TypingIndicatorProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
    /** First name of the person typing. */
    name: string;
    /** @default (name) => `${name} est en train d'écrire…` */
    label?: (name: string) => string;
}
/** Three dots in a bubble and "Hugo est en train d'écrire…", announced politely. */
export declare function TypingIndicator({ name, label, className, ...props }: TypingIndicatorProps): import("react").JSX.Element;
export interface DateSeparatorProps extends ComponentPropsWithRef<"div"> {
    /** e.g. "Aujourd'hui" or "12 décembre". */
    children: ReactNode;
}
/** A day's label between two hairlines. */
export declare function DateSeparator({ children, className, ...props }: DateSeparatorProps): import("react").JSX.Element;
