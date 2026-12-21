import { cx } from "../../utils/cx.js";
import { Sparkline } from "../Sparkline/Sparkline.js";
import SparkCard_module_default from "./SparkCard.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/SparkCard/SparkCard.tsx
/**
* Card with a figure and its sparkline, used as a toggle button that picks the
* series shown in a larger chart. Server-compatible.
*/
function SparkCard({ title, value, unit, delta, values, selected = false, selectedLabel = "Affiché", className, type = "button", ...rest }) {
	return /* @__PURE__ */ jsxs("button", {
		type,
		"aria-pressed": selected,
		className: cx(SparkCard_module_default.card, className),
		...rest,
		children: [/* @__PURE__ */ jsxs("span", {
			className: SparkCard_module_default.top,
			children: [/* @__PURE__ */ jsx("span", {
				className: SparkCard_module_default.title,
				children: title
			}), selected && /* @__PURE__ */ jsx("span", {
				className: SparkCard_module_default.tag,
				"aria-hidden": "true",
				children: selectedLabel
			})]
		}), /* @__PURE__ */ jsxs("span", {
			className: SparkCard_module_default.bottom,
			children: [/* @__PURE__ */ jsxs("span", {
				className: SparkCard_module_default.figure,
				children: [/* @__PURE__ */ jsxs("span", {
					className: SparkCard_module_default.value,
					children: [value, unit && /* @__PURE__ */ jsxs("span", {
						className: SparkCard_module_default.unit,
						children: [" ", unit]
					})]
				}), delta]
			}), /* @__PURE__ */ jsx(Sparkline, {
				values,
				className: SparkCard_module_default.spark
			})]
		})]
	});
}
export { SparkCard };

//# sourceMappingURL=SparkCard.js.map