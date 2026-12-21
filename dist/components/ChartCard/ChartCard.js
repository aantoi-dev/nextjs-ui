import { useId } from "react";
import { cx } from "../../utils/cx.js";
import ChartCard_module_default from "./ChartCard.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/ChartCard/ChartCard.tsx
/** Card holding a chart, with its title, actions and footer. Server-compatible. */
function ChartCard({ title, titleAs: Heading = "h3", description, actions, footer, children, className, ...rest }) {
	const titleId = useId();
	return /* @__PURE__ */ jsxs("section", {
		"aria-labelledby": titleId,
		className: cx(ChartCard_module_default.card, className),
		...rest,
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: ChartCard_module_default.header,
				children: [/* @__PURE__ */ jsxs("div", {
					className: ChartCard_module_default.heading,
					children: [/* @__PURE__ */ jsx(Heading, {
						id: titleId,
						className: ChartCard_module_default.title,
						children: title
					}), description && /* @__PURE__ */ jsx("p", {
						className: ChartCard_module_default.description,
						children: description
					})]
				}), actions && /* @__PURE__ */ jsx("div", {
					className: ChartCard_module_default.actions,
					children: actions
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: ChartCard_module_default.body,
				children
			}),
			footer && /* @__PURE__ */ jsx("div", {
				className: ChartCard_module_default.footer,
				children: footer
			})
		]
	});
}
export { ChartCard };

//# sourceMappingURL=ChartCard.js.map