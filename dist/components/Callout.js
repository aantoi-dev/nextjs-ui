import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { StyleSheet, View } from "react-native";
import { tokens, useTheme, withAlpha } from "../theme";
import { Glyph } from "./Icon";
import { Text } from "./Text";
/** Short message set apart from the content. The colour always comes with an icon. */
export function Callout({ tone = "info", title, role = "note", action, style, children, }) {
    const { colors } = useTheme();
    const look = {
        info: { bg: colors.bgSubtle, fg: colors.fgMuted },
        success: { bg: colors.successSubtle, fg: colors.successFg },
        warning: { bg: colors.warningSubtle, fg: colors.warningFg },
        danger: { bg: withAlpha(colors.danger, 0.12), fg: colors.danger },
    }[tone];
    return (_jsxs(View, { role: role, "aria-live": role === "status" ? "polite" : role === "alert" ? "assertive" : undefined, style: [styles.callout, { backgroundColor: look.bg }, style], children: [_jsx(View, { style: styles.icon, children: _jsx(Glyph, { name: tone, size: 16, color: look.fg, strokeWidth: 1.7 }) }), _jsxs(View, { style: styles.body, children: [_jsxs(Text, { tone: "muted", style: styles.text, children: [!!title && (_jsxs(Text, { weight: "semibold", style: styles.text, children: [title, " "] })), children] }), action] })] }));
}
const styles = StyleSheet.create({
    callout: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: tokens.radius.lg,
    },
    icon: { paddingTop: 2 },
    body: { flex: 1, gap: tokens.space[2] },
    text: { fontSize: 13, lineHeight: 20 },
});
