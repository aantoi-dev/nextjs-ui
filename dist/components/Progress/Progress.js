import { cx } from "../../utils/cx.js";
import Progress_module_default from "./Progress.module.css.js";
import { jsx } from "react/jsx-runtime";
// src/components/Progress/Progress.tsx
/** Thin progress bar. Server-compatible. */
function Progress({ value, max = 100, label, valueText, size = "md", successOnComplete = true, className, style, ...rest }) {
	const safeMax = max > 0 ? max : 1;
	const clamped = Math.min(Math.max(value, 0), safeMax);
	const percent = clamped / safeMax * 100;
	const complete = clamped >= safeMax;
	return /* @__PURE__ */ jsx("div", {
		role: "progressbar",
		"aria-label": label,
		"aria-valuemin": 0,
		"aria-valuemax": safeMax,
		"aria-valuenow": clamped,
		"aria-valuetext": valueText,
		"data-complete": complete || void 0,
		className: cx(Progress_module_default.track, Progress_module_default[size], complete && successOnComplete && Progress_module_default.success, className),
		style,
		...rest,
		children: /* @__PURE__ */ jsx("span", {
			className: Progress_module_default.fill,
			style: { width: `${percent}%` }
		})
	});
}
export { Progress };

//# sourceMappingURL=Progress.js.map