import { chartColor } from "../../charts/colors.js";
import { cx } from "../../utils/cx.js";
import ChartLegend_module_default from "./ChartLegend.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/ChartLegend/ChartLegend.tsx
/** Keys of a chart: a coloured mark beside each name. Server-compatible. */
function ChartLegend({ items, className, ...rest }) {
	return /* @__PURE__ */ jsx("ul", {
		className: cx(ChartLegend_module_default.legend, className),
		...rest,
		children: items.map((item, i) => /* @__PURE__ */ jsxs("li", {
			className: ChartLegend_module_default.item,
			children: [/* @__PURE__ */ jsx("span", {
				"aria-hidden": "true",
				className: cx(ChartLegend_module_default.mark, ChartLegend_module_default[item.shape ?? "square"]),
				style: { color: item.color ?? chartColor(i) }
			}), item.label]
		}, item.label))
	});
}
export { ChartLegend };

//# sourceMappingURL=ChartLegend.js.map