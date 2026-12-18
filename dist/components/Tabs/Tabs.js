"use client";
import * as RadixTabs from "@radix-ui/react-tabs";
import { cx } from "../../utils/cx.js";
import Tabs_module_default from "./Tabs.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/Tabs/Tabs.tsx
/** Tabs root (Radix): `value` / `defaultValue` / `onValueChange`. Arrow keys move between tabs. */
function Tabs({ className, ...props }) {
	return /* @__PURE__ */ jsx(RadixTabs.Root, {
		className: cx(Tabs_module_default.root, className),
		...props
	});
}
/** Row of underlined tabs; scrolls sideways when it does not fit (phones). */
function TabsList({ label, className, ...props }) {
	return /* @__PURE__ */ jsx(RadixTabs.List, {
		"aria-label": label,
		className: cx(Tabs_module_default.list, className),
		...props
	});
}
function TabsTrigger({ icon, className, children, ...props }) {
	return /* @__PURE__ */ jsxs(RadixTabs.Trigger, {
		className: cx(Tabs_module_default.trigger, className),
		onFocus: (event) => event.currentTarget.scrollIntoView({
			block: "nearest",
			inline: "nearest"
		}),
		...props,
		children: [icon && /* @__PURE__ */ jsx("span", {
			className: Tabs_module_default.icon,
			"aria-hidden": "true",
			children: icon
		}), children]
	});
}
function TabsContent({ className, ...props }) {
	return /* @__PURE__ */ jsx(RadixTabs.Content, {
		className: cx(Tabs_module_default.content, className),
		...props
	});
}
export { Tabs, TabsContent, TabsList, TabsTrigger };

//# sourceMappingURL=Tabs.js.map