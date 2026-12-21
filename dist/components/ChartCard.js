import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { StyleSheet, View } from "react-native";
import { tokens, useTheme } from "../theme";
import { Heading, Text } from "./Text";
/** Card holding a chart, with its title, actions and footer. */
export function ChartCard({ title, description, actions, footer, style, children, }) {
    const { colors } = useTheme();
    return (_jsxs(View, { style: [
            styles.card,
            { borderColor: colors.border, backgroundColor: colors.bgElevated },
            style,
        ], children: [_jsxs(View, { style: styles.header, children: [_jsxs(View, { style: styles.heading, children: [_jsx(Heading, { level: 3, style: styles.title, children: title }), !!description && (_jsx(Text, { tone: "muted", style: styles.description, children: description }))] }), !!actions && _jsx(View, { style: styles.actions, children: actions })] }), _jsx(View, { style: styles.body, children: children }), footer] }));
}
/** Keys of a chart: a coloured mark beside each name. */
export function ChartLegend({ items }) {
    const { chart } = useTheme();
    return (_jsx(View, { style: styles.legend, children: items.map((item, i) => (_jsxs(View, { style: styles.item, children: [_jsx(Mark, { shape: item.shape ?? "square", color: item.color ?? chart.series[i % chart.series.length] ?? chart.line }), _jsx(Text, { tone: "muted", style: styles.itemLabel, children: item.label })] }, item.label))) }));
}
function Mark({ shape, color }) {
    if (shape === "dashed") {
        return (_jsxs(View, { style: styles.dashes, children: [_jsx(View, { style: [styles.dash, { backgroundColor: color }] }), _jsx(View, { style: [styles.dash, { backgroundColor: color }] })] }));
    }
    return _jsx(View, { style: [styles[shape], { backgroundColor: color }] });
}
const styles = StyleSheet.create({
    card: {
        gap: 14,
        minWidth: 0,
        padding: tokens.space[4],
        borderWidth: 1,
        borderRadius: tokens.radius.lg,
    },
    header: { gap: tokens.space[3] },
    heading: { gap: 2 },
    title: { fontSize: 17, lineHeight: 21, letterSpacing: -0.17 },
    description: { fontSize: 13, lineHeight: 20 },
    actions: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: tokens.space[3] },
    body: { gap: tokens.space[1], minWidth: 0 },
    // Shrinks, so that a long legend wraps instead of leaving the card.
    legend: {
        flexShrink: 1,
        flexDirection: "row",
        flexWrap: "wrap",
        columnGap: tokens.space[4],
        rowGap: 6,
    },
    item: { flexDirection: "row", alignItems: "center", gap: 8 },
    itemLabel: { fontSize: 12.5, lineHeight: 18 },
    square: { width: 10, height: 10, borderRadius: 3 },
    dot: { width: 10, height: 10, borderRadius: 5 },
    diamond: {
        width: 9,
        height: 9,
        marginHorizontal: 1,
        borderRadius: 1.5,
        transform: [{ rotate: "45deg" }],
    },
    line: { width: 16, height: 2, borderRadius: 1 },
    dashes: { width: 16, flexDirection: "row", justifyContent: "space-between" },
    dash: { width: 6, height: 2 },
});
