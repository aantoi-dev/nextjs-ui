"use client";
import { useId } from "react";
import { cx } from "../../utils/cx.js";
import NumberField_module_default from "./NumberField.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/NumberField/NumberField.tsx
/**
* Compact numeric field: monospaced digits, a unit on the right and the
* expected value as a grey placeholder. Uses a text input with
* `inputMode="decimal"` so phones show a number pad and "8,5" is accepted:
* parse the value yourself. Client component.
*/
function NumberField({ label, hideLabel = false, suffix, size = "md", id, className, wrapperClassName, inputMode = "decimal", ...props }) {
	const generatedId = useId();
	const inputId = id ?? generatedId;
	return /* @__PURE__ */ jsxs("div", {
		className: cx(NumberField_module_default.field, wrapperClassName),
		children: [/* @__PURE__ */ jsx("label", {
			htmlFor: inputId,
			className: hideLabel ? NumberField_module_default.srOnly : NumberField_module_default.label,
			children: label
		}), /* @__PURE__ */ jsxs("span", {
			className: cx(NumberField_module_default.control, NumberField_module_default[size]),
			children: [/* @__PURE__ */ jsx("input", {
				id: inputId,
				type: "text",
				inputMode,
				autoComplete: "off",
				className: cx(NumberField_module_default.input, suffix != null && NumberField_module_default.withSuffix, className),
				...props
			}), suffix != null && /* @__PURE__ */ jsx("span", {
				className: NumberField_module_default.suffix,
				"aria-hidden": "true",
				children: suffix
			})]
		})]
	});
}
export { NumberField };

//# sourceMappingURL=NumberField.js.map