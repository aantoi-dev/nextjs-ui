import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { Linking, Pressable, StyleSheet, TextInput, View, } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens, useTheme } from "../theme";
import { Avatar } from "./Avatar";
import { Glyph } from "./Icon";
import { Text } from "./Text";
import { touchSlop } from "./Button";
/** Web addresses: with a scheme, or starting with "www.". */
const URL_RE = /\b(?:https?:\/\/|www\.)[^\s<>"]+/gi;
const TRAILING = /[.,;:!?)\]}'"»]+$/;
/** Splits a message into text and web addresses (`http`, `https`, `www.` only). */
export function splitLinks(text) {
    const out = [];
    let last = 0;
    for (const match of text.matchAll(URL_RE)) {
        const start = match.index;
        const url = match[0].replace(TRAILING, "");
        if (start > last)
            out.push({ text: text.slice(last, start) });
        out.push({ text: url, href: url.startsWith("www.") ? `https://${url}` : url });
        last = start + url.length;
    }
    if (last < text.length)
        out.push({ text: text.slice(last) });
    return out;
}
const firstName = (name) => name.trim().split(/\s+/)[0] ?? name;
const unreadText = (n) => `${n} non lu${n > 1 ? "s" : ""}`;
/** One conversation in the coach's list. Put them in a `FlatList`, newest first. */
export function ConversationListItem({ name, avatarSrc, preview, time, unread = 0, typing = false, ended = false, onPress, labels, testID, }) {
    const { colors } = useTheme();
    const first = firstName(name);
    const typingText = labels?.typing ? labels.typing(first) : `${first} est en train d'écrire…`;
    const endedText = labels?.ended ?? "Suivi terminé";
    const shown = typing ? typingText : (preview ?? "");
    const label = [name, time, shown, ended ? endedText : unread > 0 ? unreadText(unread) : null]
        .filter(Boolean)
        .join(", ");
    return (_jsxs(Pressable, { role: "button", "aria-label": label, onPress: onPress, testID: testID, style: ({ pressed }) => [styles.item, pressed && { backgroundColor: colors.bgMuted }], children: [_jsx(Avatar, { name: name, src: avatarSrc, size: "xl", decorative: true }), _jsxs(View, { style: styles.itemText, children: [_jsxs(View, { style: styles.row, children: [_jsx(Text, { weight: unread > 0 ? "semibold" : "medium", numberOfLines: 1, style: styles.flex, children: name }), !!time && (_jsx(Text, { size: "xs", weight: unread > 0 ? "semibold" : "regular", tone: unread > 0 ? "accent" : "muted", children: time }))] }), _jsxs(View, { style: styles.row, children: [_jsx(Text, { size: "sm", numberOfLines: 1, tone: typing ? "accent" : unread > 0 ? "default" : "muted", style: [styles.flex, typing && styles.italic], children: shown }), ended ? (_jsxs(View, { style: [styles.tag, { backgroundColor: colors.bgMuted }], children: [_jsx(Glyph, { name: "lock", size: 11, color: colors.fgMuted, strokeWidth: 1.8 }), _jsx(Text, { size: "xs", weight: "semibold", tone: "muted", style: styles.tagText, children: endedText })] })) : (unread > 0 && _jsx(Count, { value: unread }))] })] })] }));
}
function Count({ value }) {
    const { colors } = useTheme();
    return (_jsx(View, { style: [styles.count, { backgroundColor: colors.accentSolid }], children: _jsx(Text, { size: "xs", weight: "semibold", style: [styles.countText, { color: colors.accentFg }], children: value > 99 ? "99+" : value }) }));
}
/** Top of a conversation: who it is with. */
export function ChatHeader({ name, avatarSrc, description, onBack, backLabel = "Retour", actions, safeArea = true, }) {
    const { colors } = useTheme();
    const insets = useSafeAreaInsets();
    return (_jsxs(View, { style: [
            styles.header,
            {
                paddingTop: (safeArea ? insets.top : 0) + 10,
                paddingLeft: onBack ? tokens.space[2] : tokens.space[4],
                backgroundColor: colors.bg,
                borderColor: colors.border,
            },
        ], children: [onBack && (_jsx(Pressable, { role: "button", "aria-label": backLabel, onPress: onBack, style: styles.back, children: _jsx(Glyph, { name: "back", size: 22, color: colors.accent, strokeWidth: 2 }) })), _jsx(Avatar, { name: name, src: avatarSrc, size: "lg", decorative: true }), _jsxs(View, { style: styles.flex, children: [_jsx(Text, { role: "heading", weight: "semibold", numberOfLines: 1, style: styles.headerName, children: name }), !!description && (_jsx(Text, { size: "sm", tone: "muted", numberOfLines: 1, children: description }))] }), actions] }));
}
/**
 * A line about the conversation: "lecture seule" in place of the composer, or
 * "Hors ligne" under the header while messages wait for the network.
 */
export function ChatNotice({ children, tone = "locked", style }) {
    const { colors } = useTheme();
    const offline = tone === "offline";
    const fg = offline ? colors.warningFg : colors.fgMuted;
    return (_jsxs(View, { role: offline ? "status" : undefined, "aria-live": offline ? "polite" : undefined, style: [
            styles.notice,
            offline
                ? { backgroundColor: colors.warningSubtle }
                : { backgroundColor: colors.bgSubtle, borderTopWidth: 1, borderColor: colors.border },
            style,
        ], children: [_jsx(View, { style: styles.noticeIcon, children: _jsx(Glyph, { name: offline ? "offline" : "lock", size: 16, color: fg, strokeWidth: 1.7 }) }), _jsx(Text, { size: "sm", style: [styles.flex, { color: fg }], children: children })] }));
}
const LABELS = {
    edited: "modifié",
    deleted: "Message supprimé",
    pending: "En attente",
    seen: "Vu",
    actions: "Actions sur le message",
};
/** One chat message as a bubble, with its time, "modifié", "En attente" or "Vu". */
export function Message({ own = false, author, children = "", time, showMeta = true, edited = false, deleted = false, pending = false, seen = false, editing = false, onLongPress, labels, testID, }) {
    const { colors, scheme } = useTheme();
    const l = { ...LABELS, ...labels };
    const fg = deleted ? colors.fgMuted : own && !editing ? colors.accentFg : colors.fg;
    const bubble = deleted
        ? { borderWidth: 1, borderStyle: "dashed", borderColor: colors.borderStrong }
        : own
            ? editing
                ? { backgroundColor: colors.accentSubtle, borderWidth: 2, borderColor: colors.accent }
                : { backgroundColor: colors.accentSolid }
            : scheme === "dark"
                ? { backgroundColor: colors.bgMuted }
                : { backgroundColor: colors.bgElevated, borderWidth: 1, borderColor: colors.border };
    const meta = [
        time,
        edited && !deleted ? l.edited : null,
        pending ? l.pending : null,
        seen ? l.seen : null,
    ];
    const spoken = [author, deleted ? l.deleted : children, ...meta].filter(Boolean).join(", ");
    const actions = onLongPress && !deleted;
    return (_jsxs(View, { testID: testID, style: [styles.message, own && styles.own], children: [_jsx(Pressable, { "aria-label": spoken, accessibilityActions: actions ? [{ name: "longpress", label: l.actions }] : undefined, onAccessibilityAction: actions ? onLongPress : undefined, onLongPress: actions ? onLongPress : undefined, delayLongPress: 350, style: [
                    styles.bubble,
                    own ? styles.ownTail : styles.otherTail,
                    bubble,
                    pending && styles.pending,
                ], children: _jsx(Text, { style: [styles.bubbleText, { color: fg }, deleted && styles.italic], children: deleted
                        ? l.deleted
                        : splitLinks(children).map((part, i) => part.href ? (_jsx(Text, { role: "link", onPress: () => void Linking.openURL(part.href), style: [styles.link, { color: fg }], children: part.text }, i)) : (part.text)) }) }), showMeta && (time || edited || pending) && (_jsxs(View, { "aria-hidden": true, style: styles.meta, children: [!!time && (_jsx(Text, { size: "xs", tone: "muted", children: time })), edited && !deleted && (_jsxs(Text, { size: "xs", tone: "muted", children: ["\u00B7 ", l.edited] })), pending && (_jsxs(View, { style: styles.pendingTag, children: [_jsx(Glyph, { name: "clock", size: 12, color: colors.warningFg, strokeWidth: 1.8 }), _jsx(Text, { size: "xs", style: { color: colors.warningFg }, children: l.pending })] }))] })), seen && (_jsx(Text, { "aria-hidden": true, size: "xs", weight: "semibold", tone: "muted", style: styles.seen, children: l.seen }))] }));
}
/** Three dots in a bubble and "Camille est en train d'écrire…". */
export function TypingIndicator({ name, label, }) {
    const { colors, scheme } = useTheme();
    const text = label ? label(name) : `${name} est en train d'écrire…`;
    return (_jsxs(View, { role: "status", "aria-live": "polite", "aria-label": text, style: styles.message, children: [_jsx(View, { "aria-hidden": true, style: [
                    styles.dots,
                    scheme === "dark"
                        ? { backgroundColor: colors.bgMuted }
                        : { backgroundColor: colors.bgElevated, borderWidth: 1, borderColor: colors.border },
                ], children: [1, 0.75, 0.5].map((opacity) => (_jsx(View, { style: [styles.dot, { backgroundColor: colors.fgSubtle, opacity }] }, opacity))) }), _jsx(Text, { "aria-hidden": true, size: "xs", tone: "muted", style: styles.metaText, children: text })] }));
}
/** A day's label between two hairlines. */
export function DateSeparator({ children }) {
    const { colors } = useTheme();
    return (_jsxs(View, { style: styles.separator, children: [_jsx(View, { style: [styles.rule, { backgroundColor: colors.border }] }), _jsx(Text, { size: "xs", weight: "medium", tone: "muted", children: children }), _jsx(View, { style: [styles.rule, { backgroundColor: colors.border }] })] }));
}
const COMPOSER = {
    input: "Message",
    placeholder: "Écrire un message…",
    send: "Envoyer",
    save: "Enregistrer la modification",
    editing: "Modification du message",
    cancel: "Annuler",
};
/**
 * Text box and send button. The box grows with the text up to five lines. Put it
 * in a `KeyboardAvoidingView` with the list, so it stays above the keyboard.
 */
export function MessageComposer({ value, onChangeText, onSubmit, editing = false, onCancelEdit, disabled = false, safeArea = false, labels, inputProps, }) {
    const { colors, fonts } = useTheme();
    const insets = useSafeAreaInsets();
    const l = { ...COMPOSER, ...labels };
    const ref = useRef(null);
    const [focused, setFocused] = useState(false);
    const empty = value.trim() === "";
    useEffect(() => {
        if (editing)
            ref.current?.focus();
    }, [editing]);
    const submit = () => {
        if (disabled || empty)
            return;
        onSubmit(value.trim());
    };
    return (_jsxs(View, { style: [
            styles.composer,
            {
                paddingBottom: 10 + (safeArea ? insets.bottom : 0),
                backgroundColor: colors.bg,
                borderColor: colors.border,
            },
        ], children: [editing && (_jsxs(View, { style: [styles.editBanner, { backgroundColor: colors.accentSubtle }], children: [_jsx(Glyph, { name: "pen", size: 15, color: colors.fg }), _jsx(Text, { size: "sm", style: styles.flex, children: l.editing }), _jsx(Pressable, { role: "button", onPress: onCancelEdit, hitSlop: touchSlop(36), style: styles.cancel, children: _jsx(Text, { size: "sm", weight: "semibold", tone: "accent", children: l.cancel }) })] })), _jsxs(View, { style: styles.composerRow, children: [_jsx(TextInput, { ref: ref, multiline: true, value: value, onChangeText: onChangeText, editable: !disabled, placeholder: l.placeholder, placeholderTextColor: colors.fgSubtle, "aria-label": l.input, onFocus: () => setFocused(true), onBlur: () => setFocused(false), ...inputProps, style: [
                            styles.input,
                            {
                                color: colors.fg,
                                fontFamily: fonts.sans.regular,
                                backgroundColor: colors.bgElevated,
                                borderColor: focused ? colors.accent : colors.borderStrong,
                            },
                        ] }), _jsx(Pressable, { role: "button", "aria-label": editing ? l.save : l.send, "aria-disabled": disabled || empty, disabled: disabled || empty, onPress: submit, style: [
                            styles.send,
                            { backgroundColor: disabled || empty ? colors.bgMuted : colors.accentSolid },
                        ], children: _jsx(Glyph, { name: editing ? "check" : "send", size: 20, color: disabled || empty ? colors.fgSubtle : colors.accentFg, strokeWidth: editing ? 2.2 : 1.7 }) })] })] }));
}
const styles = StyleSheet.create({
    flex: { flex: 1 },
    italic: { fontStyle: "italic" },
    row: { flexDirection: "row", alignItems: "center", gap: tokens.space[2] },
    item: {
        flexDirection: "row",
        alignItems: "center",
        gap: tokens.space[3],
        minHeight: 68,
        paddingHorizontal: tokens.space[4],
        paddingVertical: 10,
    },
    itemText: { flex: 1, gap: 2 },
    tag: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        height: 20,
        paddingHorizontal: 7,
        borderRadius: tokens.radius.sm,
    },
    tagText: { fontSize: 11.5, lineHeight: 14 },
    count: {
        minWidth: 20,
        height: 20,
        paddingHorizontal: 6,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: tokens.radius.full,
    },
    countText: { lineHeight: 14, fontVariant: ["tabular-nums"] },
    header: {
        flexDirection: "row",
        alignItems: "center",
        gap: tokens.space[3],
        paddingRight: tokens.space[4],
        paddingBottom: 10,
        borderBottomWidth: 1,
    },
    headerName: { fontSize: 17, lineHeight: 22 },
    back: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
    notice: {
        flexDirection: "row",
        gap: 10,
        paddingHorizontal: tokens.space[4],
        paddingVertical: 12,
    },
    noticeIcon: { marginTop: 2 },
    message: { alignItems: "flex-start", gap: 4 },
    own: { alignItems: "flex-end" },
    bubble: { maxWidth: "80%", paddingHorizontal: 13, paddingVertical: 9, borderRadius: 18 },
    ownTail: { borderBottomRightRadius: 6 },
    otherTail: { borderBottomLeftRadius: 6 },
    pending: { opacity: 0.6 },
    bubbleText: { fontSize: tokens.text.md, lineHeight: 21 },
    link: { textDecorationLine: "underline" },
    meta: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 4 },
    metaText: { paddingHorizontal: 4 },
    pendingTag: { flexDirection: "row", alignItems: "center", gap: 4 },
    seen: { paddingHorizontal: 4 },
    dots: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        height: 38,
        paddingHorizontal: 14,
        borderRadius: 18,
        borderBottomLeftRadius: 6,
    },
    dot: { width: 6, height: 6, borderRadius: tokens.radius.full },
    separator: {
        flexDirection: "row",
        alignItems: "center",
        gap: tokens.space[3],
        marginVertical: tokens.space[2],
    },
    rule: { flex: 1, height: 1 },
    composer: { gap: 6, paddingHorizontal: tokens.space[3], paddingTop: 10, borderTopWidth: 1 },
    editBanner: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        minHeight: 40,
        paddingLeft: 10,
        paddingRight: 4,
        borderRadius: tokens.radius.md,
    },
    cancel: { minHeight: 36, justifyContent: "center", paddingHorizontal: tokens.space[2] },
    composerRow: { flexDirection: "row", alignItems: "flex-end", gap: 10 },
    input: {
        flex: 1,
        minHeight: 44,
        maxHeight: 132,
        paddingHorizontal: 14,
        paddingTop: 11,
        paddingBottom: 11,
        fontSize: tokens.text.md,
        lineHeight: 21,
        borderWidth: 1,
        borderRadius: 22,
    },
    send: {
        width: 44,
        height: 44,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: tokens.radius.full,
    },
});
