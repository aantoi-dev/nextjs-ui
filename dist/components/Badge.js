import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { StyleSheet, View } from "react-native";
import { tokens, useTheme, withAlpha } from "../theme";
import { Text } from "./Text";
/** Small status pill, e.g. "En cours" or "Terminé". */
export function Badge({ variant = "neutral", dot = false, style, children }) {
    const { colors } = useTheme();
    const look = {
        neutral: { fg: colors.fgMuted, bg: colors.bgMuted, border: "transparent" },
        accent: { fg: colors.accent, bg: colors.accentSubtle, border: "transparent" },
        success: { fg: colors.successFg, bg: colors.successSubtle, border: "transparent" },
        danger: { fg: colors.danger, bg: withAlpha(colors.danger, 0.14), border: "transparent" },
        outline: { fg: colors.fgMuted, bg: "transparent", border: colors.borderStrong },
    }[variant];
    return (_jsxs(View, { style: [styles.badge, { backgroundColor: look.bg, borderColor: look.border }, style], children: [dot && _jsx(View, { style: [styles.dot, { backgroundColor: look.fg }] }), _jsx(Text, { size: "xs", weight: "medium", style: { color: look.fg }, children: children })] }));
}
const styles = StyleSheet.create({
    badge: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 6,
        paddingHorizontal: 9,
        paddingVertical: 2,
        borderWidth: 1,
        borderRadius: tokens.radius.full,
    },
    dot: { width: 6, height: 6, borderRadius: tokens.radius.full },
});
