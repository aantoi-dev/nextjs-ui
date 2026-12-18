"use client";
import { useId } from "react";
import { cx } from "../../utils/cx.js";
import Checkbox_module_default from "./Checkbox.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/Checkbox/Checkbox.tsx
/** Native checkbox with a custom box. Works in forms and with `checked` / `onChange`. */
function Checkbox({ label, hideLabel = false, shape = "square", size = "md", id, className, wrapperClassName, ...props }) {
	const generatedId = useId();
	const inputId = id ?? generatedId;
	return /* @__PURE__ */ jsxs("span", {
		className: cx(Checkbox_module_default.root, Checkbox_module_default[size], Checkbox_module_default[shape], hideLabel && Checkbox_module_default.iconOnly, wrapperClassName),
		children: [/* @__PURE__ */ jsxs("span", {
			className: Checkbox_module_default.control,
			children: [/* @__PURE__ */ jsx("input", {
				id: inputId,
				type: "checkbox",
				className: cx(Checkbox_module_default.input, className),
				...props
			}), /* @__PURE__ */ jsx("span", {
				className: Checkbox_module_default.box,
				"aria-hidden": "true",
				children: /* @__PURE__ */ jsx("svg", {
					viewBox: "0 0 16 16",
					fill: "none",
					children: /* @__PURE__ */ jsx("path", {
						d: "M3.5 8.5l3 3 6-7",
						stroke: "currentColor",
						strokeWidth: "2.2",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					})
				})
			})]
		}), /* @__PURE__ */ jsx("label", {
			htmlFor: inputId,
			className: hideLabel ? Checkbox_module_default.srOnly : Checkbox_module_default.label,
			children: label
		})]
	});
}
export { Checkbox };

//# sourceMappingURL=Checkbox.js.map