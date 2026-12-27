import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ActivityIndicator, Pressable, StyleSheet, Text, View, } from "react-native";
import { tokens, useTheme } from "../theme";
const SIZES = {
    sm: { height: 32, padding: tokens.space[3], fontSize: tokens.text.sm },
    md: { height: 40, padding: tokens.space[4], fontSize: tokens.text.sm },
    lg: { height: 48, padding: tokens.space[6], fontSize: tokens.text.md },
};
/** Touch areas are at least 44 points tall, whatever the button's height. */
export const touchSlop = (height) => Math.max(0, Math.ceil((44 - height) / 2));
export function Button({ variant = "primary", size = "md", loading = false, fullWidth = false, startIcon: StartIcon, endIcon: EndIcon, tone = "default", disabled, style, children, ...props }) {
    const { colors, fonts, shadow } = useTheme();
    const { height, padding, fontSize } = SIZES[size];
    const look = {
        primary: { bg: colors.accentSolid, pressed: colors.accentSolidHover, fg: colors.accentFg },
        secondary: { bg: colors.bg, pressed: colors.bgMuted, fg: colors.fg },
        ghost: { bg: "transparent", pressed: colors.bgMuted, fg: colors.fg },
        danger: { bg: colors.danger, pressed: colors.dangerHover, fg: colors.dangerFg },
    }[variant];
    const fg = tone === "default" ? look.fg : colors[tone];
    const off = Boolean(disabled) || loading;
    return (_jsxs(Pressable, { role: "button", disabled: off, "aria-busy": loading || undefined, "aria-disabled": off || undefined, hitSlop: touchSlop(height), style: ({ pressed }) => [
            styles.button,
            {
                minHeight: height,
                paddingHorizontal: padding,
                backgroundColor: pressed ? look.pressed : look.bg,
                borderColor: variant === "secondary" ? colors.borderStrong : "transparent",
                boxShadow: variant === "ghost" ? undefined : shadow.sm,
                opacity: disabled ? 0.55 : 1,
            },
            fullWidth && styles.fullWidth,
            style,
        ], ...props, children: [_jsxs(View, { style: [styles.content, loading && styles.hidden], children: [StartIcon && _jsx(StartIcon, { size: 16, color: fg }), _jsx(Text, { style: { color: fg, fontSize, fontFamily: fonts.sans.medium }, children: children }), EndIcon && _jsx(EndIcon, { size: 16, color: fg })] }), loading && (_jsx(View, { style: styles.spinner, children: _jsx(ActivityIndicator, { size: "small", color: fg }) }))] }));
}
const styles = StyleSheet.create({
    button: {
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "flex-start",
        borderWidth: 1,
        borderRadius: tokens.radius.md,
    },
    fullWidth: { alignSelf: "stretch" },
    content: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: tokens.space[2],
    },
    hidden: { opacity: 0 },
    spinner: { ...StyleSheet.absoluteFill, alignItems: "center", justifyContent: "center" },
});
