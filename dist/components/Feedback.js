import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens, useTheme } from "../theme";
import { Glyph } from "./Icon";
import { Heading, Text } from "./Text";
/**
 * Short confirmation at the bottom of the screen, e.g. "3 médias supprimés". It is
 * announced to screen readers and goes away on its own. Put it last in the screen.
 */
export function Toast({ open, onOpenChange, message, tone = "success", action, duration = 4000, bottomOffset = 0, }) {
    const { colors, scheme } = useTheme();
    const insets = useSafeAreaInsets();
    // The latest callback, so that a new function at each render does not restart the timer.
    const onChange = useRef(onOpenChange);
    useEffect(() => {
        onChange.current = onOpenChange;
    });
    useEffect(() => {
        if (!open)
            return;
        const timer = setTimeout(() => onChange.current(false), duration);
        return () => clearTimeout(timer);
    }, [open, duration, message]);
    if (!open)
        return null;
    // Inverted surface, the same contrast in both themes.
    const bg = scheme === "dark" ? colors.fg : colors.bgInverse;
    const fg = scheme === "dark" ? colors.bg : colors.fgInverse;
    const mark = { success: colors.success, info: fg, danger: colors.danger }[tone];
    const glyph = { success: "success", info: "info", danger: "danger" }[tone];
    return (_jsxs(View, { role: "status", "aria-live": "polite", style: [
            styles.toast,
            { bottom: bottomOffset + Math.max(insets.bottom, tokens.space[4]), backgroundColor: bg },
        ], children: [_jsx(Glyph, { name: glyph, size: 18, color: mark }), _jsx(Text, { size: "sm", style: [styles.flex, { color: fg }], children: message }), action && (_jsx(Pressable, { role: "button", onPress: () => {
                    action.onPress();
                    onOpenChange(false);
                }, style: styles.action, children: _jsx(Text, { size: "sm", weight: "semibold", style: { color: fg, textDecorationLine: "underline" }, children: action.label }) }))] }));
}
/** What a screen shows when it has nothing yet, with the actions to start. */
export function EmptyState({ title, description, icon: Icon, children, style }) {
    const { colors } = useTheme();
    return (_jsxs(View, { style: [styles.empty, style], children: [Icon && (_jsx(View, { style: [styles.emptyIcon, { backgroundColor: colors.accentSubtle }], children: _jsx(Icon, { size: 30, color: colors.accent }) })), _jsx(Heading, { level: 4, style: styles.centred, children: title }), !!description && (_jsx(Text, { tone: "muted", style: styles.centred, children: description })), children && _jsx(View, { style: styles.actions, children: children })] }));
}
const styles = StyleSheet.create({
    toast: {
        position: "absolute",
        left: tokens.space[4],
        right: tokens.space[4],
        flexDirection: "row",
        alignItems: "center",
        gap: tokens.space[3],
        minHeight: 48,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: tokens.radius.lg,
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
    },
    flex: { flex: 1 },
    action: { minHeight: 44, justifyContent: "center", paddingHorizontal: tokens.space[2] },
    empty: {
        alignItems: "center",
        gap: tokens.space[3],
        paddingHorizontal: 28,
        paddingVertical: tokens.space[10],
    },
    emptyIcon: {
        width: 64,
        height: 64,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: tokens.radius.full,
    },
    centred: { textAlign: "center" },
    actions: { alignSelf: "stretch", gap: 10, marginTop: tokens.space[2] },
});
