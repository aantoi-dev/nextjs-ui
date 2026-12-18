"use client";
import * as RadixDialog from "@radix-ui/react-dialog";
import { useEffect, useId, useRef, useState } from "react";
import { useControllableState } from "../../hooks/useControllableState.js";
import { cx } from "../../utils/cx.js";
import { Button } from "../Button/Button.js";
import EditPanel_module_default from "./EditPanel.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/EditPanel/EditPanel.tsx
var defaultLabels = {
	close: "Fermer",
	unsavedTitle: "Modifications non enregistrées",
	unsavedDescription: "Si vous fermez maintenant, vos changements seront perdus.",
	discard: "Quitter sans enregistrer",
	keepEditing: "Continuer l'édition",
	saving: "Enregistrement en cours…"
};
/** Closes the panel, going through the unsaved-changes confirmation. Use `asChild` for your own button. */
var EditPanelClose = RadixDialog.Close;
function CloseIcon() {
	return /* @__PURE__ */ jsx("svg", {
		className: EditPanel_module_default.icon,
		viewBox: "0 0 16 16",
		fill: "none",
		"aria-hidden": "true",
		children: /* @__PURE__ */ jsx("path", {
			d: "M4 4l8 8M12 4l-8 8",
			stroke: "currentColor",
			strokeWidth: "1.6",
			strokeLinecap: "round"
		})
	});
}
function WarningIcon() {
	return /* @__PURE__ */ jsx("svg", {
		className: EditPanel_module_default.icon,
		viewBox: "0 0 16 16",
		fill: "none",
		"aria-hidden": "true",
		children: /* @__PURE__ */ jsx("path", {
			d: "M8 2.5l6 11H2l6-11zM8 6.5v3M8 11.6v.1",
			stroke: "currentColor",
			strokeWidth: "1.6",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
/**
* Modal panel that slides in from the right to hold a form: fixed header and
* footer, scrolling body, unsaved-changes confirmation and a locked saving state.
* Full screen on phones (below 48rem).
*/
function EditPanel({ open: openProp, defaultOpen = false, onOpenChange, trigger, title, eyebrow, description, size = "md", dirty = false, onDiscard, submitting = false, onSubmit, noValidate = false, footer, children, labels: labelsProp, className }) {
	const labels = {
		...defaultLabels,
		...labelsProp
	};
	const [open, setOpen] = useControllableState(openProp, defaultOpen, onOpenChange);
	const [confirming, setConfirming] = useState(false);
	const keepEditingRef = useRef(null);
	const id = useId();
	if (confirming && (!open || !dirty)) setConfirming(false);
	useEffect(() => {
		if (confirming) keepEditingRef.current?.focus();
	}, [confirming]);
	const requestOpenChange = (next) => {
		if (next) return setOpen(true);
		if (submitting) return;
		if (dirty) return setConfirming(true);
		setOpen(false);
	};
	const discard = () => {
		setConfirming(false);
		onDiscard?.();
		setOpen(false);
	};
	const content = /* @__PURE__ */ jsxs("fieldset", {
		className: EditPanel_module_default.fieldset,
		disabled: submitting,
		children: [/* @__PURE__ */ jsx("div", {
			className: EditPanel_module_default.body,
			children
		}), confirming ? /* @__PURE__ */ jsxs("div", {
			className: EditPanel_module_default.confirm,
			role: "alertdialog",
			"aria-labelledby": `${id}-unsaved`,
			"aria-describedby": `${id}-unsaved-desc`,
			children: [/* @__PURE__ */ jsxs("div", {
				className: EditPanel_module_default.confirmText,
				children: [/* @__PURE__ */ jsx("span", {
					className: EditPanel_module_default.confirmIcon,
					children: /* @__PURE__ */ jsx(WarningIcon, {})
				}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
					id: `${id}-unsaved`,
					className: EditPanel_module_default.confirmTitle,
					children: labels.unsavedTitle
				}), /* @__PURE__ */ jsx("p", {
					id: `${id}-unsaved-desc`,
					className: EditPanel_module_default.confirmDescription,
					children: labels.unsavedDescription
				})] })]
			}), /* @__PURE__ */ jsxs("div", {
				className: EditPanel_module_default.confirmActions,
				children: [/* @__PURE__ */ jsx(Button, {
					variant: "ghost",
					className: EditPanel_module_default.discard,
					onClick: discard,
					children: labels.discard
				}), /* @__PURE__ */ jsx(Button, {
					ref: keepEditingRef,
					onClick: () => setConfirming(false),
					children: labels.keepEditing
				})]
			})]
		}) : footer && /* @__PURE__ */ jsx("div", {
			className: EditPanel_module_default.footer,
			children: footer
		})]
	});
	return /* @__PURE__ */ jsxs(RadixDialog.Root, {
		open,
		onOpenChange: requestOpenChange,
		children: [trigger && /* @__PURE__ */ jsx(RadixDialog.Trigger, {
			asChild: true,
			children: trigger
		}), /* @__PURE__ */ jsxs(RadixDialog.Portal, { children: [/* @__PURE__ */ jsx(RadixDialog.Overlay, { className: EditPanel_module_default.overlay }), /* @__PURE__ */ jsxs(RadixDialog.Content, {
			className: cx(EditPanel_module_default.panel, EditPanel_module_default[size], className),
			"aria-busy": submitting || void 0,
			...description ? {} : { "aria-describedby": void 0 },
			onEscapeKeyDown: (event) => {
				if (confirming) {
					event.preventDefault();
					setConfirming(false);
				}
			},
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: EditPanel_module_default.header,
					children: [/* @__PURE__ */ jsxs("div", {
						className: EditPanel_module_default.titles,
						children: [
							eyebrow && /* @__PURE__ */ jsx("span", {
								className: EditPanel_module_default.eyebrow,
								children: eyebrow
							}),
							/* @__PURE__ */ jsx(RadixDialog.Title, {
								className: EditPanel_module_default.title,
								children: title
							}),
							description && /* @__PURE__ */ jsx(RadixDialog.Description, {
								className: EditPanel_module_default.description,
								children: description
							})
						]
					}), /* @__PURE__ */ jsx(RadixDialog.Close, {
						className: EditPanel_module_default.close,
						"aria-label": labels.close,
						disabled: submitting,
						children: /* @__PURE__ */ jsx(CloseIcon, {})
					})]
				}),
				onSubmit ? /* @__PURE__ */ jsx("form", {
					className: EditPanel_module_default.main,
					onSubmit,
					noValidate,
					children: content
				}) : /* @__PURE__ */ jsx("div", {
					className: EditPanel_module_default.main,
					children: content
				}),
				/* @__PURE__ */ jsx("span", {
					className: EditPanel_module_default.srOnly,
					role: "status",
					children: submitting ? labels.saving : ""
				})
			]
		})] })]
	});
}
export { EditPanel, EditPanelClose };

//# sourceMappingURL=EditPanel.js.map