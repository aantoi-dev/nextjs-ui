"use client";
import { ChartFrame } from "../../charts/ChartFrame.js";
import { chartColor } from "../../charts/colors.js";
import { bandScale, formatNumber, labelEvery, labelIndexes, labelPosition, linearScale, niceTicks } from "../../charts/scale.js";
import Chart_module_default from "../../charts/Chart.module.css.js";
import { cx } from "../../utils/cx.js";
import StackedBarChart_module_default from "./StackedBarChart.module.css.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/components/StackedBarChart/StackedBarChart.tsx
var TOP = 14;
var AXIS = 28;
var GAP = 2;
var RADIUS = 4;
var LABEL_GAP = 64;
/** Bar path, rounded on top only. */
function barPath(x, top, width, height, round) {
	const bottom = top + height;
	if (!round) return `M${x},${bottom}V${top}H${x + width}V${bottom}Z`;
	const r = Math.min(RADIUS, height, width / 2);
	return `M${x},${bottom}V${top + r}Q${x},${top} ${x + r},${top}H${x + width - r}Q${x + width},${top} ${x + width},${top + r}V${bottom}Z`;
}
/** Stacked columns over categories, with tooltip and keyboard cursor. */
function StackedBarChart({ categories, series, label, height = "15rem", max, ticks: ticksProp, formatValue = formatNumber, unit, showLastTotal = false, totalLabel = "Total", showXAxis = true, inset, tooltipFooter, keyboardHint = "Flèches gauche et droite pour parcourir les barres.", className }) {
	const withUnit = (v) => unit ? `${formatValue(v)} ${unit}` : formatValue(v);
	const left = inset?.left ?? 40;
	const right = inset?.right ?? 14;
	const totals = categories.map((_, i) => series.reduce((s, x) => s + (x.values[i] ?? 0), 0));
	const ticks = ticksProp ?? niceTicks(0, max ?? Math.max(...totals, 0), 4);
	const top = max ?? Math.max(ticks[ticks.length - 1] ?? 1, ...totals);
	const colors = series.map((s, k) => s.color ?? chartColor(k));
	const render = (size, active) => {
		const bottom = size.height - (showXAxis ? AXIS : 6);
		const xs = bandScale(categories.length, left, size.width - right);
		const y = linearScale([0, top], [bottom, TOP]);
		const barWidth = Math.max(2, Math.min(24, xs.slot * .58));
		const every = labelEvery(categories.length, size.width - left - right, LABEL_GAP);
		const last = categories.length - 1;
		const bars = categories.map((_, i) => {
			const x = xs.center(i) - barWidth / 2;
			let base = 0;
			const nonZero = series.map((s, k) => ({
				k,
				v: s.values[i] ?? 0
			})).filter((p) => p.v > 0);
			return /* @__PURE__ */ jsx("g", {
				className: cx(StackedBarChart_module_default.bar, active !== null && active !== i && StackedBarChart_module_default.dimmed),
				"data-index": i,
				children: nonZero.map(({ k, v }, n) => {
					const y0 = y(base);
					const y1 = y(base + v);
					base += v;
					const h = Math.max(0, y0 - y1 - (n > 0 ? GAP : 0));
					return /* @__PURE__ */ jsx("path", {
						d: barPath(x, y1, barWidth, h, n === nonZero.length - 1),
						fill: colors[k]
					}, k);
				})
			}, i);
		});
		const svg = /* @__PURE__ */ jsxs(Fragment, { children: [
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
				children: t === 0 ? "0" : withUnit(t)
			})] }, t)),
			bars,
			showLastTotal && last >= 0 && /* @__PURE__ */ jsx("text", {
				className: StackedBarChart_module_default.total,
				x: xs.center(last) + barWidth / 2 + 6,
				y: y(totals[last] ?? 0) + 4,
				children: withUnit(totals[last] ?? 0)
			}),
			showXAxis && labelIndexes(categories.length, every).map((i) => /* @__PURE__ */ jsx("text", {
				className: Chart_module_default.tick,
				...labelPosition(xs.center(i), size.width),
				y: size.height - 8,
				children: categories[i]?.label
			}, `x-${i}`))
		] });
		const category = active !== null ? categories[active] : void 0;
		let tooltip = null;
		if (active !== null && category) {
			const title = category.title ?? category.label;
			const total = totals[active] ?? 0;
			tooltip = {
				x: xs.center(active) + (active > categories.length * .6 ? -barWidth / 2 : barWidth / 2),
				y: Math.min(y(total) + 40, (TOP + bottom) / 2),
				content: /* @__PURE__ */ jsxs(Fragment, { children: [
					/* @__PURE__ */ jsx("span", {
						className: Chart_module_default.tipTitle,
						children: title
					}),
					/* @__PURE__ */ jsx("span", {
						className: Chart_module_default.tipRows,
						children: series.map((s, k) => ({
							s,
							k
						})).reverse().map(({ s, k }) => /* @__PURE__ */ jsxs("span", {
							style: { display: "contents" },
							children: [
								/* @__PURE__ */ jsx("span", {
									className: Chart_module_default.tipSwatch,
									style: { background: colors[k] }
								}),
								/* @__PURE__ */ jsx("span", {
									className: Chart_module_default.tipName,
									children: s.name
								}),
								/* @__PURE__ */ jsx("span", {
									className: Chart_module_default.tipNumber,
									children: withUnit(s.values[active] ?? 0)
								})
							]
						}, s.name))
					}),
					/* @__PURE__ */ jsxs("span", {
						className: Chart_module_default.tipTotal,
						children: [/* @__PURE__ */ jsx("span", { children: totalLabel }), /* @__PURE__ */ jsx("span", {
							className: Chart_module_default.tipNumber,
							children: withUnit(total)
						})]
					}),
					tooltipFooter && /* @__PURE__ */ jsx("span", {
						className: Chart_module_default.tipFooter,
						children: tooltipFooter(active)
					})
				] }),
				text: `${title} : ${series.map((s) => `${s.name} ${withUnit(s.values[active] ?? 0)}`).join(", ")}, ${totalLabel.toLowerCase()} ${withUnit(total)}`
			};
		}
		return {
			svg,
			tooltip
		};
	};
	return /* @__PURE__ */ jsx(ChartFrame, {
		label,
		hint: keyboardHint,
		height,
		count: categories.length,
		indexAt: (x, width) => bandScale(categories.length, left, width - right).indexAt(x),
		render,
		className
	});
}
export { StackedBarChart };

//# sourceMappingURL=StackedBarChart.js.map