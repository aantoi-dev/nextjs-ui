"use client";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Popover from "@radix-ui/react-popover";
import { useId } from "react";
import { cx } from "../../utils/cx.js";
import DataTable_module_default from "./DataTable.module.css.js";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/DataTable/DataTableFilter.tsx
function Chevron() {
	return /* @__PURE__ */ jsx("svg", {
		className: DataTable_module_default.chipChevron,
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
function chipText(header, summary) {
	return summary ? /* @__PURE__ */ jsxs(Fragment$1, { children: [
		header,
		" : ",
		/* @__PURE__ */ jsx("span", {
			className: DataTable_module_default.chipValue,
			children: summary
		})
	] }) : header;
}
/** Toolbar chip with a checkbox menu of values. */
function SelectFilter({ header, options, value, onChange }) {
	const active = value.length > 0;
	const summary = active ? options.filter((option) => value.includes(option.value)).map((option) => option.label).join(", ") || value.join(", ") : null;
	return /* @__PURE__ */ jsxs(DropdownMenu.Root, {
		modal: false,
		children: [/* @__PURE__ */ jsxs(DropdownMenu.Trigger, {
			className: cx(DataTable_module_default.chip, active && DataTable_module_default.chipActive),
			children: [chipText(header, summary), /* @__PURE__ */ jsx(Chevron, {})]
		}), /* @__PURE__ */ jsx(DropdownMenu.Portal, { children: /* @__PURE__ */ jsx(DropdownMenu.Content, {
			className: DataTable_module_default.menu,
			align: "start",
			sideOffset: 6,
			collisionPadding: 8,
			children: options.map((option) => {
				const checked = value.includes(option.value);
				return /* @__PURE__ */ jsxs(DropdownMenu.CheckboxItem, {
					className: DataTable_module_default.menuItem,
					checked,
					onSelect: (event) => event.preventDefault(),
					onCheckedChange: (next) => onChange(next ? [...value, option.value] : value.filter((v) => v !== option.value)),
					children: [/* @__PURE__ */ jsx("span", {
						className: DataTable_module_default.menuCheck,
						"aria-hidden": "true",
						children: /* @__PURE__ */ jsx(DropdownMenu.ItemIndicator, { children: /* @__PURE__ */ jsx("svg", {
							viewBox: "0 0 16 16",
							fill: "none",
							children: /* @__PURE__ */ jsx("path", {
								d: "M3.5 8.5l3 3 6-7",
								stroke: "currentColor",
								strokeWidth: "1.8",
								strokeLinecap: "round",
								strokeLinejoin: "round"
							})
						}) })
					}), option.label]
				}, option.value);
			})
		}) })]
	});
}
/** Toolbar chip with a small text field. */
function TextFilter({ header, value, placeholder, onChange }) {
	const id = useId();
	const active = value.trim().length > 0;
	return /* @__PURE__ */ jsxs(Popover.Root, { children: [/* @__PURE__ */ jsxs(Popover.Trigger, {
		className: cx(DataTable_module_default.chip, active && DataTable_module_default.chipActive),
		children: [chipText(header, active ? `« ${value.trim()} »` : null), /* @__PURE__ */ jsx(Chevron, {})]
	}), /* @__PURE__ */ jsx(Popover.Portal, { children: /* @__PURE__ */ jsxs(Popover.Content, {
		className: DataTable_module_default.popover,
		align: "start",
		sideOffset: 6,
		collisionPadding: 8,
		children: [/* @__PURE__ */ jsx("label", {
			className: DataTable_module_default.popoverLabel,
			htmlFor: id,
			children: header
		}), /* @__PURE__ */ jsx("input", {
			id,
			className: DataTable_module_default.input,
			type: "text",
			value,
			placeholder,
			onChange: (event) => onChange(event.target.value)
		})]
	}) })] });
}
export { SelectFilter, TextFilter };

//# sourceMappingURL=DataTableFilter.js.map