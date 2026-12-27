import { cx } from "../../utils/cx.js";
import { Avatar } from "../Avatar/Avatar.js";
import Chat_module_default from "./Chat.module.css.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/components/Chat/Conversation.tsx
/** The coach's conversations, newest first: a list of `ConversationListItem`. */
function ConversationList({ label = "Conversations", className, children, ...props }) {
	return /* @__PURE__ */ jsx("ul", {
		"aria-label": label,
		className: cx(Chat_module_default.conversations, className),
		...props,
		children
	});
}
/** One conversation: avatar, name, time, last message and unread count. */
function ConversationListItem({ name, avatarSrc, preview, time, unread = 0, typing = false, ended = false, selected = false, href, onSelect, linkComponent: Link = "a", labels, className }) {
	const first = name.split(/\s+/)[0] ?? name;
	const typingText = labels?.typing ? labels.typing(first) : `${first} est en train d'écrire…`;
	const unreadText = labels?.unread ? labels.unread(unread) : `${unread} non lu${unread > 1 ? "s" : ""}`;
	const body = /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Avatar, {
		name,
		src: avatarSrc,
		decorative: true,
		className: Chat_module_default.itemAvatar
	}), /* @__PURE__ */ jsxs("span", {
		className: Chat_module_default.itemText,
		children: [/* @__PURE__ */ jsxs("span", {
			className: Chat_module_default.itemTop,
			children: [/* @__PURE__ */ jsx("span", {
				className: Chat_module_default.itemName,
				children: name
			}), time && /* @__PURE__ */ jsx("span", {
				className: Chat_module_default.itemTime,
				children: time
			})]
		}), /* @__PURE__ */ jsxs("span", {
			className: Chat_module_default.itemBottom,
			children: [/* @__PURE__ */ jsx("span", {
				className: cx(Chat_module_default.itemPreview, typing && Chat_module_default.itemTyping),
				children: typing ? typingText : preview
			}), ended ? /* @__PURE__ */ jsxs("span", {
				className: Chat_module_default.endedTag,
				children: [/* @__PURE__ */ jsx(LockIcon, {}), labels?.ended ?? "Suivi terminé"]
			}) : unread > 0 && /* @__PURE__ */ jsxs("span", {
				className: Chat_module_default.count,
				children: [/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					children: unread > 99 ? "99+" : unread
				}), /* @__PURE__ */ jsx("span", {
					className: Chat_module_default.srOnly,
					children: `, ${unreadText}`
				})]
			})]
		})]
	})] });
	const common = {
		"data-unread": unread > 0 || void 0,
		"aria-current": selected ? "true" : void 0,
		className: Chat_module_default.item
	};
	return /* @__PURE__ */ jsx("li", {
		className,
		children: href ? /* @__PURE__ */ jsx(Link, {
			href,
			...common,
			children: body
		}) : /* @__PURE__ */ jsx("button", {
			type: "button",
			onClick: onSelect,
			...common,
			children: body
		})
	});
}
/** Top of a conversation: who it is with, and what can be done. */
function ChatHeader({ name, avatarSrc, description, actions, onBack, backLabel = "Retour aux conversations", level = 2, className, ...props }) {
	const Heading = `h${level}`;
	return /* @__PURE__ */ jsxs("div", {
		className: cx(Chat_module_default.header, className),
		...props,
		children: [
			onBack && /* @__PURE__ */ jsx("button", {
				type: "button",
				"aria-label": backLabel,
				title: backLabel,
				onClick: onBack,
				className: Chat_module_default.back,
				children: /* @__PURE__ */ jsx(BackIcon, {})
			}),
			/* @__PURE__ */ jsx(Avatar, {
				name,
				src: avatarSrc,
				decorative: true
			}),
			/* @__PURE__ */ jsxs("div", {
				className: Chat_module_default.headerText,
				children: [/* @__PURE__ */ jsx(Heading, {
					className: Chat_module_default.headerName,
					children: name
				}), description && /* @__PURE__ */ jsx("span", {
					className: Chat_module_default.headerDescription,
					children: description
				})]
			}),
			actions && /* @__PURE__ */ jsx("div", {
				className: Chat_module_default.headerActions,
				children: actions
			})
		]
	});
}
/**
* Takes the composer's place when nobody can write, e.g. "Le suivi est terminé :
* la conversation est en lecture seule."
*/
function ChatNotice({ icon, children, className, role = "note", ...props }) {
	return /* @__PURE__ */ jsxs("div", {
		role,
		className: cx(Chat_module_default.notice, className),
		...props,
		children: [icon === void 0 ? /* @__PURE__ */ jsx(LockIcon, {}) : icon, /* @__PURE__ */ jsx("span", { children })]
	});
}
/**
* The messaging page: the conversations on the left and the open one on the
* right; on small screens, one pane at a time. It fills its parent's height.
* Without `list` (the client's single conversation), only the right pane shows.
*/
function ChatLayout({ list, children, view = "conversation", labels, className, ...props }) {
	return /* @__PURE__ */ jsxs("div", {
		"data-view": view,
		"data-single": !list || void 0,
		className: cx(Chat_module_default.layout, className),
		...props,
		children: [list && /* @__PURE__ */ jsx("section", {
			"aria-label": labels?.list ?? "Conversations",
			className: Chat_module_default.listPane,
			children: list
		}), /* @__PURE__ */ jsx("section", {
			"aria-label": labels?.conversation ?? "Conversation",
			className: Chat_module_default.conversationPane,
			children
		})]
	});
}
function LockIcon() {
	return /* @__PURE__ */ jsx("svg", {
		width: "0.875rem",
		height: "0.875rem",
		viewBox: "0 0 16 16",
		fill: "none",
		"aria-hidden": "true",
		children: /* @__PURE__ */ jsx("path", {
			d: "M4 7.5h8v6H4zM5.5 7.5V5.5a2.5 2.5 0 0 1 5 0v2",
			stroke: "currentColor",
			strokeWidth: "1.7",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
function BackIcon() {
	return /* @__PURE__ */ jsx("svg", {
		width: "1.25rem",
		height: "1.25rem",
		viewBox: "0 0 16 16",
		fill: "none",
		"aria-hidden": "true",
		children: /* @__PURE__ */ jsx("path", {
			d: "M10 3.5L5.5 8l4.5 4.5",
			stroke: "currentColor",
			strokeWidth: "1.8",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
export { ChatHeader, ChatLayout, ChatNotice, ConversationList, ConversationListItem };

//# sourceMappingURL=Conversation.js.map