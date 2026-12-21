import { cx } from "../../utils/cx.js";
import Callout_module_default from "./Callout.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/Callout/Callout.tsx
var ICONS = {
	info: "M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM8 7.5v3M8 5.3v.2",
	success: "M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM5.5 8.2l1.8 1.8 3.2-3.7",
	warning: "M8 2.5l6 10.5H2zM8 6.5v3M8 11.3v.2",
	danger: "M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM8 5v3.5M8 10.8v.2"
};
/**
* Short message set apart from the content: an advice, a warning. The tone's
* colour always comes with an icon, never alone. Server-compatible.
* Give it `role="status"` when it appears after a user action.
*/
function Callout({ tone = "info", title, icon, children, className, role = "note", ...rest }) {
	const mark = icon === void 0 ? /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 16 16",
		width: "16",
		height: "16",
		fill: "none",
		children: /* @__PURE__ */ jsx("path", {
			d: ICONS[tone],
			stroke: "currentColor",
			strokeWidth: "1.7",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	}) : icon;
	return /* @__PURE__ */ jsxs("div", {
		role,
		className: cx(Callout_module_default.callout, Callout_module_default[tone], className),
		...rest,
		children: [mark !== null && /* @__PURE__ */ jsx("span", {
			className: Callout_module_default.icon,
			"aria-hidden": "true",
			children: mark
		}), /* @__PURE__ */ jsxs("span", {
			className: Callout_module_default.text,
			children: [
				title && /* @__PURE__ */ jsx("strong", {
					className: Callout_module_default.title,
					children: title
				}),
				" ",
				children
			]
		})]
	});
}
export { Callout };

//# sourceMappingURL=Callout.js.map