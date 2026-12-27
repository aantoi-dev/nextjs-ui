import type { ComponentPropsWithRef, ReactNode } from "react";
import type { LinkComponent } from "../../utils/link";
export interface ConversationListProps extends ComponentPropsWithRef<"ul"> {
    /** Accessible name, e.g. "Conversations". */
    label?: string;
    children?: ReactNode;
}
/** The coach's conversations, newest first: a list of `ConversationListItem`. */
export declare function ConversationList({ label, className, children, ...props }: ConversationListProps): import("react").JSX.Element;
export interface ConversationListItemProps {
    /** The other person's name. */
    name: string;
    avatarSrc?: string;
    /** Start of the last message, e.g. "Toi : Pense à filmer ta dernière série.". */
    preview?: ReactNode;
    /** e.g. "18:24", "Hier", "12 déc.". */
    time?: string;
    /** Unread messages: bold name and a count. */
    unread?: number;
    /** Replaces the preview with "Hugo est en train d'écrire…". */
    typing?: boolean;
    /** The follow-up has ended: shows a "Suivi terminé" tag. */
    ended?: boolean;
    /** The conversation open on the right: highlighted, with `aria-current`. */
    selected?: boolean;
    /** Renders the entry as a link. */
    href?: string;
    /** Renders the entry as a button. */
    onSelect?: () => void;
    linkComponent?: LinkComponent;
    labels?: {
        /** @default (first) => `${first} est en train d'écrire…` */
        typing?: (firstName: string) => string;
        /** @default "Suivi terminé" */
        ended?: string;
        /** @default (n) => `${n} non lu(s)` */
        unread?: (count: number) => string;
    };
    className?: string;
}
/** One conversation: avatar, name, time, last message and unread count. */
export declare function ConversationListItem({ name, avatarSrc, preview, time, unread, typing, ended, selected, href, onSelect, linkComponent: Link, labels, className, }: ConversationListItemProps): import("react").JSX.Element;
export interface ChatHeaderProps extends Omit<ComponentPropsWithRef<"div">, "title"> {
    /** The other person's name. */
    name: string;
    avatarSrc?: string;
    /** Under the name, e.g. "Ta coach" or "Suivi terminé le 12 décembre". */
    description?: ReactNode;
    /** Right-hand area, e.g. a "Voir la fiche" link. */
    actions?: ReactNode;
    /** Shows a back button on the left (small screens), which calls this. */
    onBack?: () => void;
    /** @default "Retour aux conversations" */
    backLabel?: string;
    /** Heading level of the name. @default 2 */
    level?: 1 | 2 | 3;
}
/** Top of a conversation: who it is with, and what can be done. */
export declare function ChatHeader({ name, avatarSrc, description, actions, onBack, backLabel, level, className, ...props }: ChatHeaderProps): import("react").JSX.Element;
export interface ChatNoticeProps extends ComponentPropsWithRef<"div"> {
    /** Replaces the lock icon; `null` removes it. */
    icon?: ReactNode;
    children: ReactNode;
}
/**
 * Takes the composer's place when nobody can write, e.g. "Le suivi est terminé :
 * la conversation est en lecture seule."
 */
export declare function ChatNotice({ icon, children, className, role, ...props }: ChatNoticeProps): import("react").JSX.Element;
export interface ChatLayoutProps extends ComponentPropsWithRef<"div"> {
    /** Left pane, usually a title, a search and a `ConversationList`. */
    list?: ReactNode;
    /** Right pane: `ChatHeader`, `MessageList` and `MessageComposer`, in that order. */
    children?: ReactNode;
    /**
     * Under 48rem only one pane fits: which one to show. A coach reaches the
     * conversation from the list and goes back with `ChatHeader`'s `onBack`.
     * @default "conversation"
     */
    view?: "list" | "conversation";
    /** Accessible names of the two panes. */
    labels?: {
        list?: string;
        conversation?: string;
    };
}
/**
 * The messaging page: the conversations on the left and the open one on the
 * right; on small screens, one pane at a time. It fills its parent's height.
 * Without `list` (the client's single conversation), only the right pane shows.
 */
export declare function ChatLayout({ list, children, view, labels, className, ...props }: ChatLayoutProps): import("react").JSX.Element;
