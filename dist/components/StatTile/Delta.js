import { cx } from "../../utils/cx.js";
import StatTile_module_default from "./StatTile.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/StatTile/Delta.tsx
var ARROWS = {
	up: "M8 13V3M4 7l4-4 4 4",
	down: "M8 3v10M4 9l4 4 4-4"
};
/** A change compared with a previous period. Server-compatible. */
function Delta({ value, trend = "flat", sentiment = "neutral", note, className, ...rest }) {
	return /* @__PURE__ */ jsxs("span", {
		className: cx(StatTile_module_default.delta, className),
		...rest,
		children: [/* @__PURE__ */ jsxs("span", {
			className: cx(StatTile_module_default.deltaValue, StatTile_module_default[sentiment]),
			children: [trend !== "flat" && /* @__PURE__ */ jsx("svg", {
				viewBox: "0 0 16 16",
				width: "13",
				height: "13",
				fill: "none",
				"aria-hidden": "true",
				children: /* @__PURE__ */ jsx("path", {
					d: ARROWS[trend],
					stroke: "currentColor",
					strokeWidth: "2",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			}), value]
		}), note && /* @__PURE__ */ jsx("span", {
			className: StatTile_module_default.deltaNote,
			children: note
		})]
	});
}
export { Delta };

//# sourceMappingURL=Delta.js.map