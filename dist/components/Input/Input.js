"use client";
import { useId } from "react";
import { cx } from "../../utils/cx.js";
import Input_module_default from "./Input.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/Input/Input.tsx
/**
* Text field with label, hint and error wired up for accessibility
* (`aria-describedby`, `aria-invalid`). Client component.
*/
function Input({ id, label, hint, error, size = "md", className, wrapperClassName, required, "aria-describedby": ariaDescribedBy, ...props }) {
	const generatedId = useId();
	const inputId = id ?? generatedId;
	const hintId = `${inputId}-hint`;
	const errorId = `${inputId}-error`;
	const hasError = Boolean(error);
	const describedBy = [ariaDescribedBy, hasError ? errorId : hint ? hintId : void 0].filter(Boolean).join(" ") || void 0;
	return /* @__PURE__ */ jsxs("div", {
		className: cx(Input_module_default.field, wrapperClassName),
		children: [
			label && /* @__PURE__ */ jsxs("label", {
				htmlFor: inputId,
				className: Input_module_default.label,
				children: [label, required && /* @__PURE__ */ jsx("span", {
					className: Input_module_default.required,
					"aria-hidden": "true",
					children: "*"
				})]
			}),
			/* @__PURE__ */ jsx("input", {
				id: inputId,
				required,
				"aria-invalid": hasError || void 0,
				"aria-describedby": describedBy,
				"data-size": size,
				className: cx(Input_module_default.input, Input_module_default[size], hasError && Input_module_default.invalid, className),
				...props
			}),
			hasError ? /* @__PURE__ */ jsx("p", {
				id: errorId,
				className: Input_module_default.error,
				role: "alert",
				children: error
			}) : hint && /* @__PURE__ */ jsx("p", {
				id: hintId,
				className: Input_module_default.hint,
				children: hint
			})
		]
	});
}
export { Input };

//# sourceMappingURL=Input.js.map