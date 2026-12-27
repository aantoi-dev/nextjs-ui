import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens, useTheme } from "../theme";
import { Text } from "./Text";
/** Bar at the top of the app. Opaque: the web's blur would cost too much on a phone. */
export function Navbar({ logo, profile }) {
    const { colors } = useTheme();
    const insets = useSafeAreaInsets();
    return (_jsx(View, { style: {
            paddingTop: insets.top,
            backgroundColor: colors.bg,
            borderBottomWidth: 1,
            borderColor: colors.border,
        }, children: _jsxs(View, { style: styles.bar, children: [logo, _jsx(View, { style: styles.end, children: profile })] }) }));
}
const unread = (n) => `${n} non lu${n > 1 ? "s" : ""}`;
/** Main navigation, at the bottom of the screen. The same on both systems. */
export function TabBar({ items, label }) {
    const { colors } = useTheme();
    const insets = useSafeAreaInsets();
    return (_jsx(View, { role: "tablist", "aria-label": label, style: [
            styles.tabs,
            { paddingBottom: insets.bottom, backgroundColor: colors.bg, borderColor: colors.border },
        ], children: items.map(({ key, label: name, icon: Icon, active, onPress, testID, badge = 0, badgeLabel = unread, }) => (_jsxs(Pressable, { role: "tab", "aria-selected": active, "aria-label": badge > 0 ? `${name}, ${badgeLabel(badge)}` : name, testID: testID, onPress: onPress, style: styles.tab, children: [_jsxs(View, { style: [styles.pill, active && { backgroundColor: colors.accentSubtle }], children: [_jsx(Icon, { size: 20, color: active ? colors.accent : colors.fgMuted }), badge > 0 && (_jsx(View, { "aria-hidden": true, style: [
                                styles.badge,
                                { backgroundColor: colors.accentSolid, borderColor: colors.bg },
                            ], children: _jsx(Text, { size: "xs", weight: "semibold", style: [styles.badgeText, { color: colors.accentFg }], children: badge > 99 ? "99+" : badge }) }))] }), _jsx(Text, { size: "xs", weight: active ? "semibold" : "medium", tone: active ? "accent" : "muted", numberOfLines: 1, maxFontSizeMultiplier: 1.4, children: name })] }, key))) }));
}
const styles = StyleSheet.create({
    bar: {
        minHeight: tokens.navbarHeight,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: tokens.space[4],
        paddingHorizontal: tokens.space[4],
    },
    end: { flexDirection: "row", alignItems: "center", gap: tokens.space[2] },
    tabs: { flexDirection: "row", borderTopWidth: 1 },
    tab: { flex: 1, alignItems: "center", gap: 2, paddingTop: 8, paddingBottom: 6 },
    pill: { paddingHorizontal: 18, paddingVertical: 4, borderRadius: tokens.radius.full },
    badge: {
        position: "absolute",
        top: -4,
        left: 34,
        minWidth: 20,
        height: 20,
        paddingHorizontal: 5,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: tokens.radius.full,
        borderWidth: 2,
    },
    badgeText: { fontSize: 11, lineHeight: 13, fontVariant: ["tabular-nums"] },
});
