import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { G, Line, Text } from "react-native-svg";
import { useTheme } from "../theme";
import { labelEvery, labelIndexes, labelPosition } from "./scale.generated";
const LABEL_GAP = 64;
/** Horizontal lines with their value on the left, and the category names below. */
export function Axes({ size: { width, height }, left, right, ticks, y, formatTick, labels, xs, }) {
    const { colors, chart, fonts } = useTheme();
    const text = { fill: colors.fgSubtle, fontFamily: fonts.mono.regular, fontSize: 11 };
    const shown = labels
        ? labelIndexes(labels.length, labelEvery(labels.length, width - left - right, LABEL_GAP))
        : [];
    return (_jsxs(_Fragment, { children: [ticks.map((tick, i) => (_jsxs(G, { children: [_jsx(Line, { x1: left, x2: width - right, y1: y(tick), y2: y(tick), stroke: i === 0 ? chart.axis : chart.grid, strokeWidth: 1 }), _jsx(Text, { x: left - 10, y: y(tick) + 4, textAnchor: "end", ...text, children: formatTick(tick) })] }, tick))), shown.map((i) => (_jsx(Text, { ...labelPosition(xs.center(i), width), y: height - 8, ...text, children: labels?.[i] }, `x-${i}`)))] }));
}
