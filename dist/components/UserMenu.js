import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens, useTheme } from "../theme";
import { Avatar } from "./Avatar";
import { Overlay } from "./Overlay";
import { Text } from "./Text";
/** Avatar button that opens the account menu under the bar. */
export function UserMenu({ user, items, triggerLabel = "Menu du compte", testID }) {
    const { colors, shadow } = useTheme();
    const insets = useSafeAreaInsets();
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    return (_jsxs(_Fragment, { children: [_jsx(Pressable, { role: "button", "aria-label": `${triggerLabel} (${user.name})`, "aria-expanded": open, testID: testID, hitSlop: 6, onPress: () => setOpen(true), style: [styles.trigger, { borderColor: open ? colors.accent : "transparent" }], children: _jsx(Avatar, { name: user.name, src: user.image, decorative: true }) }), _jsx(Overlay, { open: open, onClose: close, dimmed: false, style: {
                    alignItems: "flex-end",
                    paddingTop: insets.top + tokens.navbarHeight - tokens.space[1],
                    paddingHorizontal: tokens.space[2],
                }, children: _jsxs(View, { role: "menu", "aria-label": triggerLabel, onAccessibilityEscape: close, style: [
                        styles.menu,
                        {
                            backgroundColor: colors.bgElevated,
                            borderColor: colors.border,
                            boxShadow: shadow.lg,
                        },
                    ], children: [_jsxs(View, { style: styles.header, children: [_jsx(Avatar, { name: user.name, src: user.image, size: "lg", decorative: true }), _jsxs(View, { style: styles.identity, children: [_jsx(Text, { size: "sm", weight: "semibold", children: user.name }), !!user.email && (_jsx(Text, { size: "xs", tone: "muted", numberOfLines: 1, children: user.email }))] })] }), items.map((item, index) => {
                            const { icon: Icon } = item;
                            const danger = item.variant === "danger";
                            return (_jsxs(View, { children: [(index === 0 || item.separatorBefore) && (_jsx(View, { style: [styles.separator, { backgroundColor: colors.border }] })), _jsxs(Pressable, { role: "menuitem", testID: item.testID, onPress: () => {
                                            close();
                                            item.onSelect();
                                        }, style: ({ pressed }) => [
                                            styles.item,
                                            pressed && { backgroundColor: colors.bgMuted },
                                        ], children: [Icon && _jsx(Icon, { size: 16, color: danger ? colors.danger : colors.fgMuted }), _jsx(Text, { size: "sm", tone: danger ? "danger" : "default", children: item.label })] })] }, item.label));
                        })] }) })] }));
}
const styles = StyleSheet.create({
    trigger: { padding: 1, borderWidth: 2, borderRadius: tokens.radius.full },
    menu: {
        minWidth: 240,
        maxWidth: "100%",
        padding: tokens.space[1],
        borderWidth: 1,
        borderRadius: tokens.radius.lg,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        gap: tokens.space[3],
        padding: tokens.space[2],
        paddingBottom: tokens.space[3],
    },
    identity: { flexShrink: 1 },
    separator: { height: 1, marginVertical: tokens.space[1], marginHorizontal: -tokens.space[1] },
    item: {
        flexDirection: "row",
        alignItems: "center",
        gap: tokens.space[2],
        minHeight: 44,
        paddingHorizontal: tokens.space[2],
        borderRadius: tokens.radius.md,
    },
});
