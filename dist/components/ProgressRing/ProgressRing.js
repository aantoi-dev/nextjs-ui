import { cx } from "../../utils/cx.js";
import ProgressRing_module_default from "./ProgressRing.module.css.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/components/ProgressRing/ProgressRing.tsx
var R = 17;
var CIRCUMFERENCE = 2 * Math.PI * R;
/**
* Round progress counter: "value/max" inside a ring that fills with the
* accent, then a green disc with a check once `value` reaches `max`.
* Server-compatible.
*/
function ProgressRing({ value, max, label, size = "md", className, ...rest }) {
	const safeMax = max > 0 ? max : 1;
	const done = Math.min(Math.max(value, 0), safeMax);
	const complete = done >= safeMax;
	const a11y = label ? {
		role: "img",
		"aria-label": label
	} : { "aria-hidden": true };
	return /* @__PURE__ */ jsx("span", {
		className: cx(ProgressRing_module_default.ring, ProgressRing_module_default[size], complete && ProgressRing_module_default.complete, className),
		"data-complete": complete || void 0,
		"data-started": done > 0 || void 0,
		...a11y,
		...rest,
		children: complete ? /* @__PURE__ */ jsx("svg", {
			className: ProgressRing_module_default.check,
			viewBox: "0 0 16 16",
			fill: "none",
			"aria-hidden": "true",
			children: /* @__PURE__ */ jsx("path", {
				d: "M3.5 8.5l3 3 6-7",
				stroke: "currentColor",
				strokeWidth: "2.2",
				strokeLinecap: "round",
				strokeLinejoin: "round"
			})
		}) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("svg", {
			className: ProgressRing_module_default.track,
			viewBox: "0 0 40 40",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ jsx("circle", {
				cx: "20",
				cy: "20",
				r: R,
				className: ProgressRing_module_default.rail
			}), done > 0 && /* @__PURE__ */ jsx("circle", {
				cx: "20",
				cy: "20",
				r: R,
				className: ProgressRing_module_default.fill,
				strokeDasharray: CIRCUMFERENCE,
				strokeDashoffset: CIRCUMFERENCE * (1 - done / safeMax)
			})]
		}), /* @__PURE__ */ jsxs("span", {
			className: ProgressRing_module_default.count,
			"aria-hidden": "true",
			children: [
				done,
				"/",
				max
			]
		})] })
	});
}
export { ProgressRing };

//# sourceMappingURL=ProgressRing.js.map