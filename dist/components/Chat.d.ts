import { type ReactNode } from "react";
import { type StyleProp, type TextInputProps, type ViewStyle } from "react-native";
/** Splits a message into text and web addresses (`http`, `https`, `www.` only). */
export declare function splitLinks(text: string): {
    text: string;
    href?: string;
}[];
export interface ConversationListItemProps {
    /** The other person's name. */
    name: string;
    avatarSrc?: string;
    /** Start of the last message, e.g. "Toi : Pense à filmer ta dernière série.". */
    preview?: string;
    /** e.g. "18:24", "Hier", "12 déc.". */
    time?: string;
    /** Unread messages: bold name and a count. */
    unread?: number;
    /** Replaces the preview with "Hugo est en train d'écrire…". */
    typing?: boolean;
    /** The follow-up has ended: a "Suivi terminé" tag. */
    ended?: boolean;
    onPress: () => void;
    labels?: {
        typing?: (firstName: string) => string;
        ended?: string;
    };
    testID?: string;
}
/** One conversation in the coach's list. Put them in a `FlatList`, newest first. */
export declare function ConversationListItem({ name, avatarSrc, preview, time, unread, typing, ended, onPress, labels, testID, }: ConversationListItemProps): import("react").JSX.Element;
export interface ChatHeaderProps {
    name: string;
    avatarSrc?: string;
    /** Under the name, e.g. "Ta coach". */
    description?: string;
    /** Shows a back button (the coach, coming from the list). */
    onBack?: () => void;
    /** @default "Retour" */
    backLabel?: string;
    /** Right-hand area. */
    actions?: ReactNode;
    /** Adds the top safe-area inset, for a screen without a navigation header. @default true */
    safeArea?: boolean;
}
/** Top of a conversation: who it is with. */
export declare function ChatHeader({ name, avatarSrc, description, onBack, backLabel, actions, safeArea, }: ChatHeaderProps): import("react").JSX.Element;
export interface ChatNoticeProps {
    children: string;
    /** `locked`: read only (lock, muted). `offline`: no network (warning colours). @default "locked" */
    tone?: "locked" | "offline";
    style?: StyleProp<ViewStyle>;
}
/**
 * A line about the conversation: "lecture seule" in place of the composer, or
 * "Hors ligne" under the header while messages wait for the network.
 */
export declare function ChatNotice({ children, tone, style }: ChatNoticeProps): import("react").JSX.Element;
export interface MessageLabels {
    /** @default "modifié" */
    edited: string;
    /** @default "Message supprimé" */
    deleted: string;
    /** @default "En attente" */
    pending: string;
    /** @default "Vu" */
    seen: string;
    /** Name of the long-press action for screen readers. @default "Actions sur le message" */
    actions: string;
}
export interface MessageProps {
    /** Written by the current user: on the right, in the accent colour. */
    own?: boolean;
    /** Read before the text, e.g. "Camille" or "Toi". */
    author?: string;
    /** The text; its web addresses open in the browser. */
    children?: string;
    /** e.g. "18:21". */
    time?: string;
    /** Hides the time line, for the first messages of a group. @default true */
    showMeta?: boolean;
    edited?: boolean;
    deleted?: boolean;
    /** Written offline, not sent yet: faded, with "En attente". */
    pending?: boolean;
    /** "Vu" under the message: the last one the other person read. */
    seen?: boolean;
    /** Being edited in the composer: outlined. */
    editing?: boolean;
    /** Long press (or the screen reader's action): open a `Sheet` of actions. */
    onLongPress?: () => void;
    labels?: Partial<MessageLabels>;
    testID?: string;
}
/** One chat message as a bubble, with its time, "modifié", "En attente" or "Vu". */
export declare function Message({ own, author, children, time, showMeta, edited, deleted, pending, seen, editing, onLongPress, labels, testID, }: MessageProps): import("react").JSX.Element;
/** Three dots in a bubble and "Camille est en train d'écrire…". */
export declare function TypingIndicator({ name, label, }: {
    /** First name of the person typing. */
    name: string;
    label?: (name: string) => string;
}): import("react").JSX.Element;
/** A day's label between two hairlines. */
export declare function DateSeparator({ children }: {
    children: string;
}): import("react").JSX.Element;
export interface MessageComposerLabels {
    /** @default "Message" */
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
}
export interface MessageComposerProps {
    value: string;
    onChangeText: (text: string) => void;
    /** Called with the trimmed text; empty text is ignored. */
    onSubmit: (text: string) => void;
    /** Editing an existing message: a banner with "Annuler", and a save button. */
    editing?: boolean;
    onCancelEdit?: () => void;
    disabled?: boolean;
    /** Adds the bottom safe-area inset, when no tab bar sits under it. @default false */
    safeArea?: boolean;
    labels?: Partial<MessageComposerLabels>;
    /** Passed to the `TextInput`. */
    inputProps?: Omit<TextInputProps, "value" | "onChangeText" | "multiline" | "editable">;
}
/**
 * Text box and send button. The box grows with the text up to five lines. Put it
 * in a `KeyboardAvoidingView` with the list, so it stays above the keyboard.
 */
export declare function MessageComposer({ value, onChangeText, onSubmit, editing, onCancelEdit, disabled, safeArea, labels, inputProps, }: MessageComposerProps): import("react").JSX.Element;
