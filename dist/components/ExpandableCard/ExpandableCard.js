"use client";
import { createContext, useContext, useEffect, useId, useMemo, useRef, useState } from "react";
import { cx } from "../../utils/cx.js";
import ExpandableCard_module_default from "./ExpandableCard.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/ExpandableCard/ExpandableCard.tsx
var GroupContext = createContext(null);
/**
* Grid of `ExpandableCard`s, one open at a time. The open card takes the whole
* row; the closed ones fill the rows around it. One column on narrow screens.
*/
function ExpandableCardGroup({ value: controlled, defaultValue = "", onValueChange, minColumnWidth = "18rem", className, style, ...rest }) {
	const [uncontrolled, setUncontrolled] = useState(defaultValue);
	const value = controlled ?? uncontrolled;
	const context = useMemo(() => ({
		value,
		setOpen: (card, open) => {
			const next = open ? card : value === card ? "" : value;
			if (next === value) return;
			if (controlled === void 0) setUncontrolled(next);
			onValueChange?.(next);
		}
	}), [
		value,
		controlled,
		onValueChange
	]);
	return /* @__PURE__ */ jsx(GroupContext.Provider, {
		value: context,
		children: /* @__PURE__ */ jsx("div", {
			className: cx(ExpandableCard_module_default.group, className),
			style: {
				"--vulcan-card-min": minColumnWidth,
				...style
			},
			...rest
		})
	});
}
/**
* Card whose header is a button that opens its detail below. Alone, or inside
* an `ExpandableCardGroup` to get a grid with one card open at a time.
* The detail is only rendered while open.
*/
function ExpandableCard({ value, open: openProp, defaultOpen = false, onOpenChange, title, description, start, end, summary, level = 3, className, children, ...rest }) {
	const group = useContext(GroupContext);
	const inGroup = group !== null && value !== void 0;
	const [own, setOwn] = useState(defaultOpen);
	const open = inGroup ? group.value === value : openProp ?? own;
	const id = useId();
	const triggerId = `${id}-trigger`;
	const panelId = `${id}-panel`;
	const cardRef = useRef(null);
	const openedByUser = useRef(false);
	const setOpen = (next) => {
		openedByUser.current = next;
		if (inGroup) group.setOpen(value, next);
		else if (openProp === void 0) setOwn(next);
		onOpenChange?.(next);
	};
	useEffect(() => {
		if (!open || !openedByUser.current) return;
		openedByUser.current = false;
		const card = cardRef.current;
		if (!card?.scrollIntoView) return;
		const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
		card.scrollIntoView({
			block: "nearest",
			behavior: reduce ? "auto" : "smooth"
		});
	}, [open]);
	const Heading = `h${level}`;
	return /* @__PURE__ */ jsxs("article", {
		ref: cardRef,
		className: cx(ExpandableCard_module_default.card, className),
		"data-state": open ? "open" : "closed",
		...rest,
		children: [/* @__PURE__ */ jsx(Heading, {
			className: ExpandableCard_module_default.heading,
			children: /* @__PURE__ */ jsxs("button", {
				type: "button",
				id: triggerId,
				className: ExpandableCard_module_default.trigger,
				"aria-expanded": open,
				"aria-controls": open ? panelId : void 0,
				onClick: () => setOpen(!open),
				children: [/* @__PURE__ */ jsxs("span", {
					className: ExpandableCard_module_default.head,
					children: [
						start && /* @__PURE__ */ jsx("span", {
							className: ExpandableCard_module_default.start,
							children: start
						}),
						/* @__PURE__ */ jsxs("span", {
							className: ExpandableCard_module_default.titles,
							children: [/* @__PURE__ */ jsx("span", {
								className: ExpandableCard_module_default.title,
								children: title
							}), description && /* @__PURE__ */ jsx("span", {
								className: ExpandableCard_module_default.description,
								children: description
							})]
						}),
						end && /* @__PURE__ */ jsx("span", {
							className: ExpandableCard_module_default.end,
							children: end
						}),
						/* @__PURE__ */ jsx("svg", {
							className: ExpandableCard_module_default.chevron,
							viewBox: "0 0 16 16",
							fill: "none",
							"aria-hidden": "true",
							children: /* @__PURE__ */ jsx("path", {
								d: "M4 6l4 4 4-4",
								stroke: "currentColor",
								strokeWidth: "1.6",
								strokeLinecap: "round",
								strokeLinejoin: "round"
							})
						})
					]
				}), summary && !open && /* @__PURE__ */ jsx("span", {
					className: ExpandableCard_module_default.summary,
					children: summary
				})]
			})
		}), open && /* @__PURE__ */ jsx("div", {
			id: panelId,
			role: "region",
			"aria-labelledby": triggerId,
			className: ExpandableCard_module_default.panel,
			children
		})]
	});
}
export { ExpandableCard, ExpandableCardGroup };

//# sourceMappingURL=ExpandableCard.js.map