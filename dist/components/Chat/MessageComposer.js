"use client";
import { useEffect, useId, useRef } from "react";
import { useControllableState } from "../../hooks/useControllableState.js";
import { cx } from "../../utils/cx.js";
import Chat_module_default from "./Chat.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/Chat/MessageComposer.tsx
var LABELS = {
	input: "Message",
	placeholder: "Écrire un message…",
	send: "Envoyer",
	save: "Enregistrer la modification",
	editing: "Modification du message",
	cancel: "Annuler",
	hint: "Entrée pour envoyer · Maj + Entrée pour aller à la ligne"
};
/**
* Text box for a message: Enter sends, Shift + Enter breaks the line, and the box
* grows with the text. While `editing`, a banner offers to cancel (Escape too).
* The text is cleared after a send when the component holds its own value.
*/
function MessageComposer({ value: valueProp, defaultValue = "", onValueChange, onSubmit, editing = false, onCancelEdit, disabled = false, showHint = true, maxRows = 6, autoFocus = false, labels, start, className, ...props }) {
	const l = {
		...LABELS,
		...labels
	};
	const [value, setValue] = useControllableState(valueProp, defaultValue, onValueChange);
	const ref = useRef(null);
	const hintId = useId();
	const empty = value.trim() === "";
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		el.style.height = "auto";
		const css = getComputedStyle(el);
		const line = parseFloat(css.lineHeight) || 22;
		const padding = parseFloat(css.paddingTop) + parseFloat(css.paddingBottom);
		const border = parseFloat(css.borderTopWidth) + parseFloat(css.borderBottomWidth);
		const max = line * maxRows + padding + border;
		el.style.height = `${Math.min(el.scrollHeight + border, max)}px`;
	}, [value, maxRows]);
	useEffect(() => {
		if (!(autoFocus || editing)) return;
		const el = ref.current;
		if (!el) return;
		el.focus();
		el.setSelectionRange(el.value.length, el.value.length);
	}, [autoFocus, editing]);
	const submit = () => {
		if (disabled || empty) return;
		onSubmit(value.trim());
		if (valueProp === void 0) setValue("");
	};
	const handleKeyDown = (event) => {
		if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
			event.preventDefault();
			submit();
		} else if (event.key === "Escape" && editing) {
			event.preventDefault();
			onCancelEdit?.();
		}
	};
	return /* @__PURE__ */ jsxs("form", {
		className: cx(Chat_module_default.composer, className),
		onSubmit: (event) => {
			event.preventDefault();
			submit();
		},
		...props,
		children: [
			editing && /* @__PURE__ */ jsxs("div", {
				className: Chat_module_default.editBanner,
				children: [
					/* @__PURE__ */ jsx(PenIcon, {}),
					/* @__PURE__ */ jsx("span", {
						className: Chat_module_default.grow,
						children: l.editing
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						className: Chat_module_default.textButton,
						onClick: onCancelEdit,
						children: l.cancel
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: Chat_module_default.composerRow,
				children: [
					start,
					/* @__PURE__ */ jsx("textarea", {
						ref,
						rows: 1,
						value,
						onChange: (event) => setValue(event.target.value),
						onKeyDown: handleKeyDown,
						placeholder: l.placeholder,
						"aria-label": l.input,
						"aria-describedby": showHint ? hintId : void 0,
						disabled,
						className: Chat_module_default.textarea
					}),
					/* @__PURE__ */ jsx("button", {
						type: "submit",
						"aria-label": editing ? l.save : l.send,
						title: editing ? l.save : l.send,
						disabled: disabled || empty,
						className: Chat_module_default.send,
						children: editing ? /* @__PURE__ */ jsx(CheckIcon, {}) : /* @__PURE__ */ jsx(SendIcon, {})
					})
				]
			}),
			showHint && /* @__PURE__ */ jsx("span", {
				id: hintId,
				className: Chat_module_default.hint,
				children: l.hint
			})
		]
	});
}
var icon = (d, size = "1.25rem") => function Icon() {
	return /* @__PURE__ */ jsx("svg", {
		width: size,
		height: size,
		viewBox: "0 0 16 16",
		fill: "none",
		"aria-hidden": "true",
		children: /* @__PURE__ */ jsx("path", {
			d,
			stroke: "currentColor",
			strokeWidth: "1.7",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
};
var SendIcon = icon("M14 2L7 9M14 2l-4.5 12-2.5-5-5-2.5z");
var CheckIcon = icon("M3.5 8.5l3 3 6-7");
var PenIcon = icon("M10.5 2.5l3 3L6 13H3v-3z", "1rem");
export { MessageComposer };

//# sourceMappingURL=MessageComposer.js.map