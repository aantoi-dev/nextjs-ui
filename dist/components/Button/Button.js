import { cx } from "../../utils/cx.js";
import Button_module_default from "./Button.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/Button/Button.tsx
/**
* Server-compatible button (no client-side state). Usable directly in
* React Server Components; attach `onClick` from a client component.
*/
function Button({ variant = "primary", size = "md", loading = false, fullWidth = false, startIcon, endIcon, disabled, className, children, type = "button", ...props }) {
	return /* @__PURE__ */ jsxs("button", {
		type,
		disabled: disabled || loading,
		"aria-busy": loading || void 0,
		"data-variant": variant,
		"data-size": size,
		className: cx(Button_module_default.button, Button_module_default[variant], Button_module_default[size], fullWidth && Button_module_default.fullWidth, loading && Button_module_default.loading, className),
		...props,
		children: [
			loading && /* @__PURE__ */ jsx("span", {
				className: Button_module_default.spinner,
				"aria-hidden": "true"
			}),
			startIcon && /* @__PURE__ */ jsx("span", {
				className: Button_module_default.icon,
				children: startIcon
			}),
			/* @__PURE__ */ jsx("span", {
				className: Button_module_default.label,
				children
			}),
			endIcon && /* @__PURE__ */ jsx("span", {
				className: Button_module_default.icon,
				children: endIcon
			})
		]
	});
}
export { Button };

//# sourceMappingURL=Button.js.map