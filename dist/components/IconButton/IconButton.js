import { cx } from "../../utils/cx.js";
import IconButton_module_default from "./IconButton.module.css.js";
import { jsx } from "react/jsx-runtime";
// src/components/IconButton/IconButton.tsx
/** Button that shows only an icon. Server-compatible. */
function IconButton({ label, icon, variant = "ghost", size = "md", className, type = "button", ...props }) {
	return /* @__PURE__ */ jsx("button", {
		type,
		"aria-label": label,
		title: label,
		className: cx(IconButton_module_default.button, IconButton_module_default[variant], IconButton_module_default[size], className),
		...props,
		children: /* @__PURE__ */ jsx("span", {
			className: IconButton_module_default.icon,
			"aria-hidden": "true",
			children: icon
		})
	});
}
export { IconButton };

//# sourceMappingURL=IconButton.js.map