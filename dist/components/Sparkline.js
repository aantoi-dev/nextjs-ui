import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { View } from "react-native";
import Svg, { Circle, Polyline } from "react-native-svg";
import { useTheme } from "../theme";
/** Small trend line without axes. Decorative: write the figure beside it. */
export function Sparkline({ values, width = 110, height = 44, markLast = true, color, }) {
    const { colors } = useTheme();
    const pad = 6;
    const lo = Math.min(...values);
    const span = Math.max(...values) - lo || 1;
    const x = (i) => pad + ((width - 2 * pad) * i) / Math.max(values.length - 1, 1);
    const y = (v) => pad + (height - 2 * pad) * (1 - (v - lo) / span);
    const last = values.length - 1;
    const lastValue = values[last];
    return (_jsx(View, { "aria-hidden": true, children: _jsxs(Svg, { width: width, height: height, children: [values.length > 1 && (_jsx(Polyline, { points: values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" "), fill: "none", stroke: color ?? colors.fgMuted, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" })), markLast && lastValue !== undefined && (_jsx(Circle, { cx: x(last), cy: y(lastValue), r: 4.5, fill: colors.accent, stroke: colors.bgElevated, strokeWidth: 2 }))] }) }));
}
