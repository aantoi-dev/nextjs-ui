import { cx } from "../../utils/cx.js";
import Badge_module_default from "./Badge.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/Badge/Badge.tsx
/** Small status pill, e.g. "En cours" or "Terminé" in a table cell. */
function Badge({ variant = "neutral", dot = false, className, children, ...rest }) {
	return /* @__PURE__ */ jsxs("span", {
		className: cx(Badge_module_default.badge, Badge_module_default[variant], className),
		...rest,
		children: [dot && /* @__PURE__ */ jsx("span", {
			className: Badge_module_default.dot,
			"aria-hidden": "true"
		}), children]
	});
}
export { Badge };

//# sourceMappingURL=Badge.js.map