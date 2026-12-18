"use client";
import * as RadixSelect from "@radix-ui/react-select";
import { useId } from "react";
import { cx } from "../../utils/cx.js";
import Select_module_default from "./Select.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/Select/Select.tsx
function Chevron() {
	return /* @__PURE__ */ jsx("svg", {
		className: Select_module_default.chevron,
		viewBox: "0 0 16 16",
		fill: "none",
		"aria-hidden": "true",
		children: /* @__PURE__ */ jsx("path", {
			d: "M4 6l4 4 4-4",
			stroke: "currentColor",
			strokeWidth: "1.6",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
/**
* Compact select (Radix Select): a button that opens a list of options with an
* optional description each. Typing jumps to an option; arrows, Enter, Escape
* work as in a native select. Client component.
*/
function Select({ options, value, defaultValue, onValueChange, label, hideLabel = false, placeholder, menuTitle, menuHint, mono = false, size = "md", disabled, required, name, id, className }) {
	const generatedId = useId();
	const triggerId = id ?? generatedId;
	return /* @__PURE__ */ jsxs("div", {
		className: cx(Select_module_default.field, className),
		children: [/* @__PURE__ */ jsx("label", {
			htmlFor: triggerId,
			className: hideLabel ? Select_module_default.srOnly : Select_module_default.label,
			children: label
		}), /* @__PURE__ */ jsxs(RadixSelect.Root, {
			value,
			defaultValue,
			onValueChange,
			disabled,
			required,
			name,
			children: [/* @__PURE__ */ jsxs(RadixSelect.Trigger, {
				id: triggerId,
				className: cx(Select_module_default.trigger, Select_module_default[size], mono && Select_module_default.mono),
				children: [/* @__PURE__ */ jsx("span", {
					className: Select_module_default.value,
					children: /* @__PURE__ */ jsx(RadixSelect.Value, { placeholder })
				}), /* @__PURE__ */ jsx(RadixSelect.Icon, {
					asChild: true,
					children: /* @__PURE__ */ jsx(Chevron, {})
				})]
			}), /* @__PURE__ */ jsx(RadixSelect.Portal, { children: /* @__PURE__ */ jsxs(RadixSelect.Content, {
				className: cx(Select_module_default.menu, mono && Select_module_default.mono),
				position: "popper",
				sideOffset: 6,
				align: "start",
				collisionPadding: 8,
				children: [(menuTitle || menuHint) && /* @__PURE__ */ jsxs("div", {
					className: Select_module_default.menuHead,
					"aria-hidden": "true",
					children: [/* @__PURE__ */ jsx("span", {
						className: Select_module_default.menuTitle,
						children: menuTitle
					}), /* @__PURE__ */ jsx("span", {
						className: Select_module_default.menuHint,
						children: menuHint
					})]
				}), /* @__PURE__ */ jsx(RadixSelect.Viewport, {
					className: Select_module_default.viewport,
					children: options.map((option) => /* @__PURE__ */ jsxs(RadixSelect.Item, {
						value: option.value,
						disabled: option.disabled,
						className: Select_module_default.item,
						children: [
							/* @__PURE__ */ jsx(RadixSelect.ItemText, { children: /* @__PURE__ */ jsx("span", {
								className: Select_module_default.itemLabel,
								children: option.label
							}) }),
							option.description && /* @__PURE__ */ jsx("span", {
								className: Select_module_default.itemDescription,
								children: option.description
							}),
							/* @__PURE__ */ jsx(RadixSelect.ItemIndicator, {
								className: Select_module_default.indicator,
								children: /* @__PURE__ */ jsx("svg", {
									viewBox: "0 0 16 16",
									fill: "none",
									"aria-hidden": "true",
									children: /* @__PURE__ */ jsx("path", {
										d: "M3.5 8.5l3 3 6-7",
										stroke: "currentColor",
										strokeWidth: "2",
										strokeLinecap: "round",
										strokeLinejoin: "round"
									})
								})
							})
						]
					}, option.value))
				})]
			}) })]
		})]
	});
}
export { Select };

//# sourceMappingURL=Select.js.map