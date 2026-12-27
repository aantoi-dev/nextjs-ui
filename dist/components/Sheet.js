import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens, useTheme, withAlpha } from "../theme";
import { Overlay } from "./Overlay";
import { Text } from "./Text";
/**
 * Panel that rises from the bottom of the screen: a choice of actions (`SheetAction`),
 * a confirmation, a short list. Pressing outside, or Android's back button, closes it.
 */
export function Sheet({ open, onOpenChange, title, description, icon: Icon, tone = "default", children, footer, }) {
    const { colors, fonts, shadow } = useTheme();
    const insets = useSafeAreaInsets();
    const close = () => onOpenChange(false);
    const iconColor = tone === "danger" ? colors.danger : colors.accent;
    return (_jsx(Overlay, { open: open, onClose: close, style: styles.bottom, children: _jsxs(View, { role: "dialog", "aria-modal": true, "aria-label": title, onAccessibilityEscape: close, style: [
                styles.sheet,
                {
                    paddingBottom: Math.max(tokens.space[4], insets.bottom),
                    backgroundColor: colors.bgElevated,
                    borderColor: colors.border,
                    boxShadow: shadow.lg,
                },
            ], children: [_jsx(View, { "aria-hidden": true, style: [styles.grabber, { backgroundColor: colors.borderStrong }] }), _jsxs(ScrollView, { style: styles.scroll, keyboardShouldPersistTaps: "handled", contentContainerStyle: styles.content, children: [_jsxs(View, { style: [styles.header, Icon && styles.centred], children: [Icon && (_jsx(View, { style: [styles.icon, { backgroundColor: withAlpha(iconColor, 0.12) }], children: _jsx(Icon, { size: 24, color: iconColor }) })), _jsx(Text, { role: "heading", style: [
                                        { fontFamily: fonts.heading, fontSize: tokens.text.xl, lineHeight: 26 },
                                        Icon && styles.centredText,
                                    ], children: title }), !!description && (_jsx(Text, { size: "sm", tone: "muted", style: Icon && styles.centredText, children: description }))] }), children] }), footer && _jsx(View, { style: styles.footer, children: footer })] }) }));
}
/** One choice in a `Sheet`: an icon in a tinted square, a label and a second line. */
export function SheetAction({ label, description, icon: Icon, onPress, tone = "default", disabled, testID, }) {
    const { colors } = useTheme();
    const color = tone === "danger" ? colors.danger : colors.accent;
    return (_jsxs(Pressable, { role: "button", "aria-label": description ? `${label}, ${description}` : label, "aria-disabled": disabled || undefined, disabled: disabled, testID: testID, onPress: onPress, style: ({ pressed }) => [
            styles.action,
            { borderColor: colors.border },
            pressed && { backgroundColor: colors.bgSubtle },
            disabled && { opacity: 0.45 },
        ], children: [Icon && (_jsx(View, { style: [styles.actionIcon, { backgroundColor: withAlpha(color, 0.1) }], children: _jsx(Icon, { size: 20, color: color }) })), _jsxs(View, { style: styles.flex, children: [_jsx(Text, { weight: "semibold", tone: tone === "danger" ? "danger" : "default", children: label }), !!description && (_jsx(Text, { size: "sm", tone: "muted", children: description }))] })] }));
}
const styles = StyleSheet.create({
    bottom: { justifyContent: "flex-end" },
    sheet: {
        maxHeight: "90%",
        paddingTop: tokens.space[2],
        borderTopWidth: 1,
        borderTopLeftRadius: 18,
        borderTopRightRadius: 18,
    },
    grabber: { alignSelf: "center", width: 36, height: 5, borderRadius: tokens.radius.full },
    scroll: { flexGrow: 0 },
    content: { gap: tokens.space[3], padding: tokens.space[4] },
    header: { gap: tokens.space[1] },
    centred: { alignItems: "center", gap: tokens.space[2] },
    centredText: { textAlign: "center" },
    icon: {
        width: 52,
        height: 52,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: tokens.radius.full,
    },
    footer: { gap: tokens.space[2], paddingHorizontal: tokens.space[4] },
    action: {
        flexDirection: "row",
        alignItems: "center",
        gap: tokens.space[3],
        minHeight: 60,
        paddingVertical: tokens.space[2],
        paddingHorizontal: tokens.space[1],
        borderBottomWidth: 1,
    },
    actionIcon: {
        width: 42,
        height: 42,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: tokens.radius.lg,
    },
    flex: { flex: 1 },
});
