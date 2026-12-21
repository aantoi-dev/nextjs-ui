import { cx } from "../../utils/cx.js";
import Sparkline_module_default from "./Sparkline.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/Sparkline/Sparkline.tsx
/**
* Small trend line without axes. Colour: `currentColor` for the line, the
* accent for the last point. Server-compatible.
*/
function Sparkline({ values, width = 110, height = 44, markLast = true, label, className, ...rest }) {
	const pad = 6;
	const lo = Math.min(...values);
	const span = Math.max(...values) - lo || 1;
	const x = (i) => pad + (width - 12) * i / Math.max(values.length - 1, 1);
	const y = (v) => pad + (height - 12) * (1 - (v - lo) / span);
	const last = values.length - 1;
	const lastValue = values[last];
	return /* @__PURE__ */ jsxs("svg", {
		viewBox: `0 0 ${width} ${height}`,
		width,
		height,
		className: cx(Sparkline_module_default.sparkline, className),
		...label ? {
			role: "img",
			"aria-label": label
		} : { "aria-hidden": true },
		...rest,
		children: [values.length > 1 && /* @__PURE__ */ jsx("polyline", {
			className: Sparkline_module_default.line,
			points: values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")
		}), markLast && lastValue !== void 0 && /* @__PURE__ */ jsx("circle", {
			className: Sparkline_module_default.last,
			cx: x(last),
			cy: y(lastValue),
			r: 4.5
		})]
	});
}
export { Sparkline };

//# sourceMappingURL=Sparkline.js.map