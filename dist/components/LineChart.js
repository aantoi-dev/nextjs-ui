import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Circle, G, Line, Polygon, Polyline, Rect, Text as SvgText } from "react-native-svg";
import { Axes } from "../charts/Axes";
import { ChartFrame, TooltipTitle } from "../charts/ChartFrame";
import { bandScale, formatNumber, linearScale, niceTicks } from "../charts/scale.generated";
import { useTheme } from "../theme";
import { Text } from "./Text";
const TOP = 16;
const AXIS = 28;
/** Line chart over categories (weeks, sessions…), explored with a finger. */
export function LineChart({ data, label, height = 288, domain, ticks: ticksProp, formatValue = formatNumber, unit, color, area = true, showPoints = false, band, references = [], endLabel = false, showXAxis = true, inset, renderTooltip, describePoint, accessibilityHint = "Balayez vers le haut ou le bas pour parcourir les points.", }) {
    const { colors, chart, fonts } = useTheme();
    const lineColor = color ?? chart.line;
    const withUnit = (v) => (unit ? `${formatValue(v)} ${unit}` : formatValue(v));
    const left = inset?.left ?? 44;
    const right = inset?.right ?? (endLabel ? 96 : 14);
    const values = data.map((d) => d.value);
    const extent = domain ?? [
        Math.min(...values, ...(band ? [band.from] : [])),
        Math.max(...values, ...(band ? [band.to] : [])),
    ];
    // Some air around the data, so that the line does not touch the axis.
    const pad = domain ? 0 : (extent[1] - extent[0]) * 0.1;
    const ticks = ticksProp ?? niceTicks(extent[0] - pad, extent[1] + pad, 4);
    const lo = domain ? domain[0] : Math.min(ticks[0] ?? 0, extent[0]);
    const hi = domain ? domain[1] : Math.max(ticks[ticks.length - 1] ?? 1, extent[1]);
    const endCaption = typeof endLabel === "object" ? endLabel.caption : undefined;
    const outline = { stroke: colors.bgElevated, strokeWidth: 2 };
    const render = (size, active) => {
        if (data.length === 0)
            return { svg: null, tooltip: null };
        const bottom = size.height - (showXAxis ? AXIS : 6);
        const plotRight = size.width - right;
        const xs = bandScale(data.length, left, plotRight);
        const y = linearScale([lo, hi], [bottom, TOP]);
        const last = data.length - 1;
        const path = data
            .map((d, i) => `${xs.center(i).toFixed(1)},${y(d.value).toFixed(1)}`)
            .join(" ");
        const lastDatum = data[last];
        const svg = (_jsxs(_Fragment, { children: [band && (_jsx(Rect, { x: left, y: y(band.to), width: Math.max(0, plotRight - left), height: Math.max(0, y(band.from) - y(band.to)), fill: chart.band })), _jsx(Axes, { size: size, left: left, right: right, ticks: ticks, y: y, formatTick: formatValue, labels: showXAxis ? data.map((d) => d.label) : undefined, xs: xs }), references.map((r) => (_jsxs(G, { children: [_jsx(Line, { x1: left, x2: plotRight, y1: y(r.value), y2: y(r.value), stroke: colors.fgSubtle, strokeWidth: 1.5, strokeDasharray: "6 4" }), !!r.label && (_jsx(SvgText, { x: plotRight + 8, y: y(r.value) + 4, fill: colors.fgMuted, fontFamily: fonts.sans.regular, fontSize: 11.5, children: r.label }))] }, `ref-${r.value}`))), area && last > 0 && (_jsx(Polygon, { points: `${xs.center(0)},${bottom} ${path} ${xs.center(last)},${bottom}`, fill: lineColor, fillOpacity: 0.1 })), active !== null && (_jsx(Line, { x1: xs.center(active), x2: xs.center(active), y1: TOP, y2: bottom, stroke: colors.fgSubtle, strokeWidth: 1 })), last > 0 && (_jsx(Polyline, { points: path, fill: "none", stroke: lineColor, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" })), data.map((d, i) => {
                    const cx = xs.center(i);
                    const cy = y(d.value);
                    if (d.tone === "highlight") {
                        // Half a diagonal of the web's square, which is turned by 45°.
                        const r = ((xs.slot < 16 ? 3.5 : 6) + (active === i ? 1 : 0)) * Math.SQRT2;
                        return (_jsx(Polygon, { points: `${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`, fill: colors.accent, strokeLinejoin: "round", ...outline }, i));
                    }
                    const warning = d.tone === "warning";
                    // A single point has no line to show it.
                    const shown = showPoints || active === i || last === 0 || (endLabel && i === last);
                    if (!warning && !shown)
                        return null;
                    return (_jsx(Circle, { cx: cx, cy: cy, r: warning || active === i ? 5 : 4, fill: warning ? colors.warning : lineColor, ...outline }, i));
                }), !!endLabel && lastDatum && (_jsxs(_Fragment, { children: [_jsx(SvgText, { x: xs.center(last) + 14, y: y(lastDatum.value) - (endCaption ? 2 : -5), fill: colors.fg, fontFamily: fonts.sans.semibold, fontSize: 15, children: withUnit(lastDatum.value) }), !!endCaption && (_jsx(SvgText, { x: xs.center(last) + 14, y: y(lastDatum.value) + 15, fill: colors.fgMuted, fontFamily: fonts.sans.regular, fontSize: 12, children: endCaption }))] }))] }));
        const datum = active === null ? undefined : data[active];
        if (active === null || !datum)
            return { svg, tooltip: null };
        const title = datum.title ?? datum.label;
        return {
            svg,
            tooltip: {
                x: xs.center(active),
                y: y(datum.value),
                content: renderTooltip ? (renderTooltip(datum, active)) : (_jsxs(_Fragment, { children: [_jsx(TooltipTitle, { children: title }), _jsx(Text, { weight: "semibold", style: { fontSize: 15, lineHeight: 22 }, children: withUnit(datum.value) })] })),
                text: describePoint ? describePoint(datum, active) : `${title} : ${withUnit(datum.value)}`,
            },
        };
    };
    return (_jsx(ChartFrame, { label: label, hint: accessibilityHint, height: height, count: data.length, indexAt: (x, width) => bandScale(data.length, left, width - right).indexAt(x), render: render }));
}
