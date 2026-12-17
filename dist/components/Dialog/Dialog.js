"use client";
import * as RadixDialog from "@radix-ui/react-dialog";
import { cx } from "../../utils/cx.js";
import Dialog_module_default from "./Dialog.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/Dialog/Dialog.tsx
/** Root: controls open state (`open` / `onOpenChange` / `defaultOpen`). */
var Dialog = RadixDialog.Root;
/** Element that opens the dialog. Use `asChild` to render your own button. */
var DialogTrigger = RadixDialog.Trigger;
/** Element that closes the dialog. Use `asChild` to render your own button. */
var DialogClose = RadixDialog.Close;
/** Modal panel rendered in a portal, with overlay, focus trap and Escape-to-close. */
function DialogContent({ title, description, size = "md", hideCloseButton = false, closeLabel = "Fermer", container, className, children, ...props }) {
	return /* @__PURE__ */ jsxs(RadixDialog.Portal, {
		container,
		children: [/* @__PURE__ */ jsx(RadixDialog.Overlay, { className: Dialog_module_default.overlay }), /* @__PURE__ */ jsxs(RadixDialog.Content, {
			className: cx(Dialog_module_default.content, Dialog_module_default[size], className),
			...description ? {} : { "aria-describedby": void 0 },
			...props,
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: Dialog_module_default.header,
					children: [/* @__PURE__ */ jsx(RadixDialog.Title, {
						className: Dialog_module_default.title,
						children: title
					}), description && /* @__PURE__ */ jsx(RadixDialog.Description, {
						className: Dialog_module_default.description,
						children: description
					})]
				}),
				children && /* @__PURE__ */ jsx("div", {
					className: Dialog_module_default.body,
					children
				}),
				!hideCloseButton && /* @__PURE__ */ jsx(RadixDialog.Close, {
					className: Dialog_module_default.close,
					"aria-label": closeLabel,
					children: /* @__PURE__ */ jsx("svg", {
						width: "1rem",
						height: "1rem",
						viewBox: "0 0 16 16",
						fill: "none",
						"aria-hidden": "true",
						children: /* @__PURE__ */ jsx("path", {
							d: "M4 4l8 8M12 4l-8 8",
							stroke: "currentColor",
							strokeWidth: "1.5",
							strokeLinecap: "round"
						})
					})
				})
			]
		})]
	});
}
/** Right-aligned action row, typically at the bottom of a DialogContent. */
function DialogFooter({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		className: cx(Dialog_module_default.footer, className),
		...props
	});
}
export { Dialog, DialogClose, DialogContent, DialogFooter, DialogTrigger };

//# sourceMappingURL=Dialog.js.map