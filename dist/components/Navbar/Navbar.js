"use client";
import * as RadixDialog from "@radix-ui/react-dialog";
import { useEffect, useState } from "react";
import { cx } from "../../utils/cx.js";
import { isActiveHref } from "../../utils/link.js";
import Navbar_module_default from "./Navbar.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/Navbar/Navbar.tsx
/** Width from which the section links are shown inline (keep in sync with Navbar.module.css). */
var DESKTOP_QUERY = "(min-width: 64rem)";
/**
* Responsive top navigation bar: logo left, section links centered, profile right.
* Its look follows the theme (--vulcan-navbar-* tokens): frosted glass with a tinted pill
* on the active link in light mode, basalt with a glowing lava underline in dark mode.
*
* - ≥ 1024px: links inline.
* - < 1024px (phones, tablets portrait, phones in landscape): hamburger + left drawer.
* - Bar 64px tall; compact 48px on phones in landscape (see --vulcan-navbar-bar-height).
*/
function Navbar({ logo, logoHref = "/", logoLabel = "Accueil", items, activeHref, linkComponent: Link = "a", profile, drawerFooter, navLabel = "Navigation principale", openMenuLabel = "Ouvrir le menu", closeMenuLabel = "Fermer le menu", className, ...props }) {
	const [open, setOpen] = useState(false);
	const [lastActiveHref, setLastActiveHref] = useState(activeHref);
	if (activeHref !== lastActiveHref) {
		setLastActiveHref(activeHref);
		setOpen(false);
	}
	useEffect(() => {
		if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
		const query = window.matchMedia(DESKTOP_QUERY);
		const onChange = (event) => {
			if (event.matches) setOpen(false);
		};
		query.addEventListener("change", onChange);
		return () => query.removeEventListener("change", onChange);
	}, []);
	const isActive = (item) => item.active ?? isActiveHref(item.href, activeHref);
	const renderLinks = (variant) => items.map((item) => {
		const active = isActive(item);
		return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(Link, {
			href: item.href,
			"aria-current": active ? "page" : void 0,
			"data-active": active || void 0,
			className: variant === "inline" ? Navbar_module_default.link : Navbar_module_default.drawerLink,
			onClick: variant === "drawer" ? () => setOpen(false) : void 0,
			children: [item.icon && /* @__PURE__ */ jsx("span", {
				className: Navbar_module_default.linkIcon,
				"aria-hidden": "true",
				children: item.icon
			}), /* @__PURE__ */ jsx("span", { children: item.label })]
		}) }, item.href);
	});
	return /* @__PURE__ */ jsx("header", {
		className: cx(Navbar_module_default.navbar, className),
		...props,
		children: /* @__PURE__ */ jsxs("div", {
			className: Navbar_module_default.inner,
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: Navbar_module_default.start,
					children: [/* @__PURE__ */ jsxs(RadixDialog.Root, {
						open,
						onOpenChange: setOpen,
						children: [/* @__PURE__ */ jsx(RadixDialog.Trigger, {
							className: Navbar_module_default.menuButton,
							"aria-label": openMenuLabel,
							children: /* @__PURE__ */ jsx(MenuIcon, {})
						}), /* @__PURE__ */ jsxs(RadixDialog.Portal, { children: [/* @__PURE__ */ jsx(RadixDialog.Overlay, { className: Navbar_module_default.overlay }), /* @__PURE__ */ jsxs(RadixDialog.Content, {
							className: Navbar_module_default.drawer,
							"aria-describedby": void 0,
							children: [
								/* @__PURE__ */ jsx(RadixDialog.Title, {
									className: Navbar_module_default.srOnly,
									children: navLabel
								}),
								/* @__PURE__ */ jsxs("div", {
									className: Navbar_module_default.drawerHeader,
									children: [/* @__PURE__ */ jsx(Link, {
										href: logoHref,
										"aria-label": logoLabel,
										className: Navbar_module_default.logo,
										onClick: () => setOpen(false),
										children: logo
									}), /* @__PURE__ */ jsx(RadixDialog.Close, {
										className: Navbar_module_default.menuButton,
										"aria-label": closeMenuLabel,
										children: /* @__PURE__ */ jsx(CloseIcon, {})
									})]
								}),
								/* @__PURE__ */ jsx("nav", {
									"aria-label": navLabel,
									className: Navbar_module_default.drawerNav,
									children: /* @__PURE__ */ jsx("ul", {
										className: Navbar_module_default.drawerList,
										children: renderLinks("drawer")
									})
								}),
								drawerFooter && /* @__PURE__ */ jsx("div", {
									className: Navbar_module_default.drawerFooter,
									children: drawerFooter
								})
							]
						})] })]
					}), /* @__PURE__ */ jsx(Link, {
						href: logoHref,
						"aria-label": logoLabel,
						className: Navbar_module_default.logo,
						children: logo
					})]
				}),
				/* @__PURE__ */ jsx("nav", {
					"aria-label": navLabel,
					className: Navbar_module_default.center,
					children: /* @__PURE__ */ jsx("ul", {
						className: Navbar_module_default.list,
						children: renderLinks("inline")
					})
				}),
				/* @__PURE__ */ jsx("div", {
					className: Navbar_module_default.end,
					children: profile
				})
			]
		})
	});
}
function MenuIcon() {
	return /* @__PURE__ */ jsx("svg", {
		width: "1.25rem",
		height: "1.25rem",
		viewBox: "0 0 20 20",
		fill: "none",
		"aria-hidden": "true",
		children: /* @__PURE__ */ jsx("path", {
			d: "M3 5h14M3 10h14M3 15h14",
			stroke: "currentColor",
			strokeWidth: "1.5",
			strokeLinecap: "round"
		})
	});
}
function CloseIcon() {
	return /* @__PURE__ */ jsx("svg", {
		width: "1.25rem",
		height: "1.25rem",
		viewBox: "0 0 20 20",
		fill: "none",
		"aria-hidden": "true",
		children: /* @__PURE__ */ jsx("path", {
			d: "M5 5l10 10M15 5L5 15",
			stroke: "currentColor",
			strokeWidth: "1.5",
			strokeLinecap: "round"
		})
	});
}
export { Navbar };

//# sourceMappingURL=Navbar.js.map