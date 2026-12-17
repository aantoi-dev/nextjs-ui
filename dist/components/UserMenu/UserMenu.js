"use client";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Fragment } from "react";
import { cx } from "../../utils/cx.js";
import { Avatar } from "../Avatar/Avatar.js";
import UserMenu_module_default from "./UserMenu.module.css.js";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
// src/components/UserMenu/UserMenu.tsx
/** Avatar button that opens an account menu (keyboard accessible, built on Radix). */
function UserMenu({ user, items = [], linkComponent: Link = "a", triggerLabel = "Menu du compte", header, className }) {
	return /* @__PURE__ */ jsxs(DropdownMenu.Root, {
		modal: false,
		children: [/* @__PURE__ */ jsx(DropdownMenu.Trigger, {
			className: cx(UserMenu_module_default.trigger, className),
			"aria-label": `${triggerLabel} (${user.name})`,
			children: /* @__PURE__ */ jsx(Avatar, {
				name: user.name,
				src: user.image,
				decorative: true
			})
		}), /* @__PURE__ */ jsx(DropdownMenu.Portal, { children: /* @__PURE__ */ jsxs(DropdownMenu.Content, {
			className: UserMenu_module_default.content,
			align: "end",
			sideOffset: 8,
			collisionPadding: 8,
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: UserMenu_module_default.header,
					children: [/* @__PURE__ */ jsx(Avatar, {
						name: user.name,
						src: user.image,
						size: "lg",
						decorative: true
					}), /* @__PURE__ */ jsxs("div", {
						className: UserMenu_module_default.identity,
						children: [/* @__PURE__ */ jsx("span", {
							className: UserMenu_module_default.name,
							children: user.name
						}), user.email && /* @__PURE__ */ jsx("span", {
							className: UserMenu_module_default.email,
							children: user.email
						})]
					})]
				}),
				header,
				items.length > 0 && /* @__PURE__ */ jsx(DropdownMenu.Separator, { className: UserMenu_module_default.separator }),
				items.map((item, index) => {
					const content = /* @__PURE__ */ jsxs(Fragment$1, { children: [item.icon && /* @__PURE__ */ jsx("span", {
						className: UserMenu_module_default.icon,
						"aria-hidden": "true",
						children: item.icon
					}), item.label] });
					const itemClass = cx(UserMenu_module_default.item, item.variant === "danger" && UserMenu_module_default.danger);
					return /* @__PURE__ */ jsxs(Fragment, { children: [item.separatorBefore && index > 0 && /* @__PURE__ */ jsx(DropdownMenu.Separator, { className: UserMenu_module_default.separator }), item.href ? /* @__PURE__ */ jsx(DropdownMenu.Item, {
						asChild: true,
						className: itemClass,
						disabled: item.disabled,
						onSelect: item.onSelect,
						children: /* @__PURE__ */ jsx(Link, {
							href: item.href,
							children: content
						})
					}) : /* @__PURE__ */ jsx(DropdownMenu.Item, {
						className: itemClass,
						disabled: item.disabled,
						onSelect: item.onSelect,
						children: content
					})] }, index);
				})
			]
		}) })]
	});
}
export { UserMenu };

//# sourceMappingURL=UserMenu.js.map