"use client";
import { ChartFrame } from "../../charts/ChartFrame.js";
import { bandScale, formatNumber, labelEvery, labelIndexes, labelPosition, linearScale, niceTicks } from "../../charts/scale.js";
import Chart_module_default from "../../charts/Chart.module.css.js";
import LineChart_module_default from "./LineChart.module.css.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/components/LineChart/LineChart.tsx
var TOP = 16;
var AXIS = 28;
var LABEL_GAP = 64;
/** Line chart over categories (weeks, sessions…), with tooltip and keyboard cursor. */
function LineChart({ data, label, height = "18rem", domain, ticks: ticksProp, formatValue = formatNumber, unit, area = true, showPoints = false, band, references = [], endLabel = false, showXAxis = true, inset, renderTooltip, describePoint, keyboardHint = "Flèches gauche et droite pour parcourir les points.", className }) {
	const withUnit = (v) => unit ? `${formatValue(v)} ${unit}` : formatValue(v);
	const left = inset?.left ?? 44;
	const right = inset?.right ?? (endLabel ? 96 : 14);
	const values = data.map((d) => d.value);
	const extent = domain ?? [Math.min(...values, ...band ? [band.from] : []), Math.max(...values, ...band ? [band.to] : [])];
	const pad = domain ? 0 : (extent[1] - extent[0]) * .1;
	const ticks = ticksProp ?? niceTicks(extent[0] - pad, extent[1] + pad, 4);
	const lo = domain ? domain[0] : Math.min(ticks[0] ?? 0, extent[0]);
	const hi = domain ? domain[1] : Math.max(ticks[ticks.length - 1] ?? 1, extent[1]);
	const endCaption = typeof endLabel === "object" ? endLabel.caption : void 0;
	const render = (size, active) => {
		const bottom = size.height - (showXAxis ? AXIS : 6);
		const xs = bandScale(data.length, left, size.width - right);
		const y = linearScale([lo, hi], [bottom, TOP]);
		const last = data.length - 1;
		const every = labelEvery(data.length, size.width - left - right, LABEL_GAP);
		const path = data.map((d, i) => `${xs.center(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(" ");
		const lastDatum = data[last];
		const svg = /* @__PURE__ */ jsxs(Fragment, { children: [
			band && /* @__PURE__ */ jsx("rect", {
				className: Chart_module_default.band,
				x: left,
				y: y(band.to),
				width: Math.max(0, size.width - left - right),
				height: Math.max(0, y(band.from) - y(band.to))
			}),
			ticks.map((t, i) => /* @__PURE__ */ jsxs("g", { children: [/* @__PURE__ */ jsx("line", {
				className: i === 0 ? Chart_module_default.axis : Chart_module_default.grid,
				x1: left,
				x2: size.width - right,
				y1: y(t),
				y2: y(t)
			}), /* @__PURE__ */ jsx("text", {
				className: Chart_module_default.tick,
				x: left - 10,
				y: y(t) + 4,
				textAnchor: "end",
				children: formatValue(t)
			})] }, t)),
			references.map((r) => /* @__PURE__ */ jsxs("g", { children: [/* @__PURE__ */ jsx("line", {
				className: Chart_module_default.reference,
				x1: left,
				x2: size.width - right,
				y1: y(r.value),
				y2: y(r.value)
			}), r.label && /* @__PURE__ */ jsx("text", {
				className: Chart_module_default.referenceLabel,
				x: size.width - right + 8,
				y: y(r.value) + 4,
				children: r.label
			})] }, `ref-${r.value}`)),
			showXAxis && labelIndexes(data.length, every).map((i) => /* @__PURE__ */ jsx("text", {
				className: Chart_module_default.tick,
				...labelPosition(xs.center(i), size.width),
				y: size.height - 8,
				children: data[i]?.label
			}, `x-${i}`)),
			area && data.length > 1 && /* @__PURE__ */ jsx("polygon", {
				className: LineChart_module_default.area,
				points: `${xs.center(0)},${bottom} ${path} ${xs.center(last)},${bottom}`
			}),
			active !== null && /* @__PURE__ */ jsx("line", {
				className: Chart_module_default.crosshair,
				x1: xs.center(active),
				x2: xs.center(active),
				y1: TOP,
				y2: bottom
			}),
			/* @__PURE__ */ jsx("polyline", {
				className: LineChart_module_default.line,
				points: path
			}),
			data.map((d, i) => {
				const cx = xs.center(i);
				const cy = y(d.value);
				if (d.tone === "highlight") {
					const s = (xs.slot < 16 ? 3.5 : 6) + (active === i ? 1 : 0);
					return /* @__PURE__ */ jsx("rect", {
						className: LineChart_module_default.highlight,
						x: cx - s,
						y: cy - s,
						width: s * 2,
						height: s * 2,
						rx: 2,
						transform: `rotate(45 ${cx} ${cy})`,
						"data-tone": "highlight"
					}, i);
				}
				if (d.tone === "warning" || showPoints || active === i || endLabel && i === last) return /* @__PURE__ */ jsx("circle", {
					className: d.tone === "warning" ? LineChart_module_default.warning : LineChart_module_default.point,
					cx,
					cy,
					r: d.tone === "warning" || active === i ? 5 : 4,
					"data-tone": d.tone ?? "default"
				}, i);
				return null;
			}),
			endLabel && lastDatum && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("text", {
				className: Chart_module_default.endValue,
				x: xs.center(last) + 14,
				y: y(lastDatum.value) - (endCaption ? 2 : -5),
				children: withUnit(lastDatum.value)
			}), endCaption && /* @__PURE__ */ jsx("text", {
				className: Chart_module_default.endCaption,
				x: xs.center(last) + 14,
				y: y(lastDatum.value) + 15,
				children: endCaption
			})] })
		] });
		const datum = active !== null ? data[active] : void 0;
		return {
			svg,
			tooltip: active !== null && datum ? {
				x: xs.center(active),
				y: y(datum.value),
				content: renderTooltip ? renderTooltip(datum, active) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", {
					className: Chart_module_default.tipTitle,
					children: datum.title ?? datum.label
				}), /* @__PURE__ */ jsx("span", {
					className: Chart_module_default.tipValue,
					children: withUnit(datum.value)
				})] }),
				text: describePoint ? describePoint(datum, active) : `${datum.title ?? datum.label} : ${withUnit(datum.value)}`
			} : null
		};
	};
	return /* @__PURE__ */ jsx(ChartFrame, {
		label,
		hint: keyboardHint,
		height,
		count: data.length,
		indexAt: (x, width) => bandScale(data.length, left, width - right).indexAt(x),
		render,
		className
	});
}
export { LineChart };

//# sourceMappingURL=LineChart.js.map