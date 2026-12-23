"use client";
import * as RadixTabs from "@radix-ui/react-tabs";
import { cx } from "../../utils/cx.js";
import DetailPanes_module_default from "./DetailPanes.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/DetailPanes/DetailPanes.tsx
/**
* A few sections of detail, e.g. inside an open `ExpandableCard`: side by side
* when their container is at least 40rem wide, otherwise behind segmented tabs.
* Every pane stays mounted, so what is typed in one survives a tab change.
*/
function DetailPanes({ panes, label, level = 4, defaultValue, className, ...props }) {
	const Heading = `h${level}`;
	return /* @__PURE__ */ jsxs(RadixTabs.Root, {
		className: cx(DetailPanes_module_default.root, className),
		defaultValue: defaultValue ?? panes[0]?.value,
		...props,
		children: [/* @__PURE__ */ jsx(RadixTabs.List, {
			"aria-label": label,
			className: DetailPanes_module_default.list,
			children: panes.map((pane) => /* @__PURE__ */ jsx(RadixTabs.Trigger, {
				value: pane.value,
				className: DetailPanes_module_default.tab,
				children: pane.label
			}, pane.value))
		}), /* @__PURE__ */ jsx("div", {
			className: DetailPanes_module_default.panes,
			children: panes.map((pane) => /* @__PURE__ */ jsxs(RadixTabs.Content, {
				value: pane.value,
				forceMount: true,
				className: DetailPanes_module_default.pane,
				style: { flexGrow: pane.grow ?? 1 },
				children: [/* @__PURE__ */ jsx(Heading, {
					className: DetailPanes_module_default.title,
					children: pane.label
				}), pane.content]
			}, pane.value))
		})]
	});
}
export { DetailPanes };

//# sourceMappingURL=DetailPanes.js.map