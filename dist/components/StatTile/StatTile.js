import { cx } from "../../utils/cx.js";
import StatTile_module_default from "./StatTile.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/StatTile/StatTile.tsx
/** Key figure with its label and change. Server-compatible. */
function StatTile({ label, value, unit, icon, delta, size = "md", className, ...rest }) {
	return /* @__PURE__ */ jsxs("div", {
		className: cx(StatTile_module_default.tile, StatTile_module_default[size], className),
		...rest,
		children: [
			/* @__PURE__ */ jsxs("span", {
				className: StatTile_module_default.label,
				children: [icon && /* @__PURE__ */ jsx("span", {
					className: StatTile_module_default.icon,
					"aria-hidden": "true",
					children: icon
				}), label]
			}),
			/* @__PURE__ */ jsxs("span", {
				className: StatTile_module_default.value,
				children: [value, unit && /* @__PURE__ */ jsx("span", {
					className: StatTile_module_default.unit,
					children: unit
				})]
			}),
			delta
		]
	});
}
export { StatTile };

//# sourceMappingURL=StatTile.js.map