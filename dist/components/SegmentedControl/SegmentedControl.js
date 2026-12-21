"use client";
import { useId } from "react";
import { useControllableState } from "../../hooks/useControllableState.js";
import { cx } from "../../utils/cx.js";
import SegmentedControl_module_default from "./SegmentedControl.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/SegmentedControl/SegmentedControl.tsx
/**
* A few mutually exclusive choices shown side by side, e.g. a period. Built on
* native radio buttons: Tab enters the group, arrow keys change the choice.
*/
function SegmentedControl({ options, value: valueProp, defaultValue, onValueChange, label, hideLabel = false, size = "md", fullWidth = false, name, disabled = false, className }) {
	const generated = useId();
	const groupName = name ?? generated;
	const [value, setValue] = useControllableState(valueProp, defaultValue ?? options[0]?.value ?? "", onValueChange);
	return /* @__PURE__ */ jsxs("fieldset", {
		className: cx(SegmentedControl_module_default.fieldset, fullWidth && SegmentedControl_module_default.fullWidth, className),
		disabled,
		children: [/* @__PURE__ */ jsx("legend", {
			className: hideLabel ? SegmentedControl_module_default.srOnly : SegmentedControl_module_default.legend,
			children: label
		}), /* @__PURE__ */ jsx("div", {
			className: cx(SegmentedControl_module_default.track, SegmentedControl_module_default[size]),
			children: options.map((option) => /* @__PURE__ */ jsxs("label", {
				className: SegmentedControl_module_default.option,
				children: [/* @__PURE__ */ jsx("input", {
					type: "radio",
					className: SegmentedControl_module_default.input,
					name: groupName,
					value: option.value,
					checked: value === option.value,
					disabled: option.disabled,
					onChange: () => setValue(option.value)
				}), /* @__PURE__ */ jsx("span", {
					className: SegmentedControl_module_default.text,
					children: option.label
				})]
			}, option.value))
		})]
	});
}
export { SegmentedControl };

//# sourceMappingURL=SegmentedControl.js.map