import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { StyleSheet, View } from "react-native";
import { tokens, useTheme } from "../theme";
import { Glyph } from "./Icon";
import { Text } from "./Text";
/** A change compared with a previous period. */
export function Delta({ value, trend = "flat", sentiment = "neutral", note }) {
    const { colors } = useTheme();
    const color = {
        positive: colors.successFg,
        negative: colors.danger,
        neutral: colors.fgMuted,
    }[sentiment];
    return (_jsxs(View, { style: styles.delta, children: [_jsxs(View, { style: styles.change, children: [trend !== "flat" && _jsx(Glyph, { name: trend, size: 13, color: color, strokeWidth: 2 }), _jsx(Text, { weight: "semibold", style: [styles.small, { color }], children: value })] }), !!note && (_jsx(Text, { tone: "subtle", style: styles.small, children: note }))] }));
}
/** Key figure with its label and change, at the web's phone size. */
export function StatTile({ label, value, unit, icon: Icon, delta, style }) {
    const { colors, fonts } = useTheme();
    return (_jsxs(View, { style: [
            styles.tile,
            { borderColor: colors.border, backgroundColor: colors.bgElevated },
            style,
        ], children: [_jsxs(View, { style: styles.label, children: [Icon && _jsx(Icon, { size: 15, color: colors.accent }), _jsx(Text, { weight: "medium", tone: "muted", style: styles.labelText, children: label })] }), _jsxs(Text, { style: [styles.value, { fontFamily: fonts.heading }], children: [value, !!unit && (_jsxs(Text, { weight: "medium", tone: "muted", style: styles.unit, children: [" ", unit] }))] }), delta] }));
}
const styles = StyleSheet.create({
    tile: {
        gap: 6,
        minWidth: 0,
        paddingTop: 14,
        paddingHorizontal: 14,
        paddingBottom: tokens.space[4],
        borderWidth: 1,
        borderRadius: tokens.radius.lg,
    },
    label: { flexDirection: "row", alignItems: "center", gap: 8 },
    labelText: { flexShrink: 1, fontSize: 12.5, lineHeight: 18 },
    value: { fontSize: 26, lineHeight: 31, letterSpacing: -0.52 },
    unit: { fontSize: 13, letterSpacing: 0 },
    delta: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: 6, rowGap: 2 },
    change: { flexDirection: "row", alignItems: "center", gap: 4 },
    small: { fontSize: 13, lineHeight: 20 },
});
