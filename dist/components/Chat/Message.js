"use client";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { cx } from "../../utils/cx.js";
import Chat_module_default from "./Chat.module.css.js";
import { linkify } from "./linkify.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/Chat/Message.tsx
var LABELS = {
	edited: "modifié",
	deleted: "Message supprimé",
	pending: "En attente",
	seen: "Vu",
	actions: "Actions sur le message"
};
/** One chat message as a bubble, with its time, "modifié", "En attente" or "Vu". */
function Message({ own = false, author, children, time, dateTime, showMeta = true, edited = false, deleted = false, pending = false, seen = false, editing = false, actions, labels, className, ...props }) {
	const l = {
		...LABELS,
		...labels
	};
	const content = deleted ? l.deleted : typeof children === "string" ? linkify(children, Chat_module_default.link) : children;
	const menu = !deleted && actions && actions.length > 0 && /* @__PURE__ */ jsxs(DropdownMenu.Root, {
		modal: false,
		children: [/* @__PURE__ */ jsx(DropdownMenu.Trigger, {
			className: Chat_module_default.actionsTrigger,
			"aria-label": l.actions,
			children: /* @__PURE__ */ jsx(MoreIcon, {})
		}), /* @__PURE__ */ jsx(DropdownMenu.Portal, { children: /* @__PURE__ */ jsx(DropdownMenu.Content, {
			className: Chat_module_default.menu,
			side: "top",
			align: own ? "end" : "start",
			sideOffset: 6,
			children: actions.map((action, i) => /* @__PURE__ */ jsxs(DropdownMenu.Item, {
				className: cx(Chat_module_default.menuItem, action.variant === "danger" && Chat_module_default.danger),
				onSelect: action.onSelect,
				children: [action.icon && /* @__PURE__ */ jsx("span", {
					className: Chat_module_default.menuIcon,
					"aria-hidden": "true",
					children: action.icon
				}), action.label]
			}, i))
		}) })]
	});
	return /* @__PURE__ */ jsxs("div", {
		"data-own": own || void 0,
		"data-pending": pending || void 0,
		className: cx(Chat_module_default.message, className),
		...props,
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: Chat_module_default.line,
				children: [/* @__PURE__ */ jsxs("div", {
					className: cx(Chat_module_default.bubble, deleted && Chat_module_default.deleted, editing && Chat_module_default.editing),
					children: [author && /* @__PURE__ */ jsx("span", {
						className: Chat_module_default.srOnly,
						children: `${author} : `
					}), content]
				}), menu && /* @__PURE__ */ jsx("span", {
					className: Chat_module_default.actions,
					children: menu
				})]
			}),
			showMeta && (time || edited || pending) && /* @__PURE__ */ jsxs("span", {
				className: Chat_module_default.meta,
				children: [
					time && /* @__PURE__ */ jsx("time", {
						dateTime,
						children: time
					}),
					edited && !deleted && /* @__PURE__ */ jsxs("span", { children: ["· ", l.edited] }),
					pending && /* @__PURE__ */ jsxs("span", {
						className: Chat_module_default.pending,
						children: [/* @__PURE__ */ jsx(ClockIcon, {}), l.pending]
					})
				]
			}),
			seen && /* @__PURE__ */ jsx("span", {
				className: Chat_module_default.seen,
				children: l.seen
			})
		]
	});
}
/** Three dots in a bubble and "Hugo est en train d'écrire…", announced politely. */
function TypingIndicator({ name, label, className, ...props }) {
	const text = label ? label(name) : `${name} est en train d'écrire…`;
	return /* @__PURE__ */ jsxs("div", {
		role: "status",
		className: cx(Chat_module_default.message, Chat_module_default.typing, className),
		...props,
		children: [/* @__PURE__ */ jsxs("span", {
			className: Chat_module_default.dotsBubble,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ jsx("span", { className: Chat_module_default.dot }),
				/* @__PURE__ */ jsx("span", { className: Chat_module_default.dot }),
				/* @__PURE__ */ jsx("span", { className: Chat_module_default.dot })
			]
		}), /* @__PURE__ */ jsx("span", {
			className: Chat_module_default.meta,
			children: text
		})]
	});
}
/** A day's label between two hairlines. */
function DateSeparator({ children, className, ...props }) {
	return /* @__PURE__ */ jsxs("div", {
		className: cx(Chat_module_default.separator, className),
		...props,
		children: [
			/* @__PURE__ */ jsx("span", {
				"aria-hidden": "true",
				className: Chat_module_default.rule
			}),
			children,
			/* @__PURE__ */ jsx("span", {
				"aria-hidden": "true",
				className: Chat_module_default.rule
			})
		]
	});
}
function MoreIcon() {
	return /* @__PURE__ */ jsx("svg", {
		width: "1.125rem",
		height: "1.125rem",
		viewBox: "0 0 16 16",
		fill: "none",
		"aria-hidden": "true",
		children: /* @__PURE__ */ jsx("path", {
			d: "M3.5 8h.01M8 8h.01M12.5 8h.01",
			stroke: "currentColor",
			strokeWidth: "2.4",
			strokeLinecap: "round"
		})
	});
}
function ClockIcon() {
	return /* @__PURE__ */ jsx("svg", {
		width: "0.75rem",
		height: "0.75rem",
		viewBox: "0 0 16 16",
		fill: "none",
		"aria-hidden": "true",
		children: /* @__PURE__ */ jsx("path", {
			d: "M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM8 5v3l2 1.5",
			stroke: "currentColor",
			strokeWidth: "1.7",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
export { DateSeparator, Message, TypingIndicator };

//# sourceMappingURL=Message.js.map