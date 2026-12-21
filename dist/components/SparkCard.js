import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Pressable, StyleSheet, View } from "react-native";
import { tokens, useTheme } from "../theme";
import { Sparkline } from "./Sparkline";
import { Text } from "./Text";
/** Card with a figure and its sparkline: a button that picks the series of a larger chart. */
export function SparkCard({ title, value, unit, delta, values, selected = false, selectedLabel = "Affiché", onPress, testID, style, }) {
    const { colors, fonts } = useTheme();
    return (_jsxs(Pressable, { role: "button", "aria-selected": selected, testID: testID, onPress: onPress, style: [
            styles.card,
            {
                borderColor: selected ? colors.accent : colors.border,
                backgroundColor: selected ? colors.accentSubtle : colors.bgElevated,
            },
            style,
        ], children: [_jsxs(View, { style: styles.top, children: [_jsx(Text, { size: "sm", weight: "semibold", numberOfLines: 1, style: styles.title, children: title }), selected && (_jsx(Text, { weight: "medium", tone: "accent", "aria-hidden": true, style: styles.tag, children: selectedLabel }))] }), _jsxs(View, { style: styles.bottom, children: [_jsxs(View, { style: styles.figure, children: [_jsxs(Text, { style: [styles.value, { fontFamily: fonts.heading }], children: [value, !!unit && (_jsxs(Text, { weight: "medium", tone: "muted", style: styles.unit, children: [" ", unit] }))] }), delta] }), _jsx(Sparkline, { values: values, color: selected ? colors.accent : undefined })] })] }));
}
const styles = StyleSheet.create({
    card: {
        gap: 10,
        minWidth: 0,
        paddingVertical: tokens.space[4],
        paddingHorizontal: 18,
        borderWidth: 1,
        borderRadius: tokens.radius.lg,
    },
    top: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 },
    title: { flexShrink: 1 },
    tag: { fontSize: 11.5, lineHeight: 16 },
    bottom: {
        flexDirection: "row",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: tokens.space[3],
    },
    figure: { flexShrink: 1, gap: 2 },
    value: { fontSize: 24, lineHeight: 28, letterSpacing: -0.48 },
    unit: { fontSize: 13, letterSpacing: 0 },
});
