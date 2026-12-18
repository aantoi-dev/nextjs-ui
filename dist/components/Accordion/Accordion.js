"use client";
import * as RadixAccordion from "@radix-ui/react-accordion";
import { cx } from "../../utils/cx.js";
import Accordion_module_default from "./Accordion.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/Accordion/Accordion.tsx
/**
* Stack of bordered cards that fold and unfold, one open at a time (Radix
* Accordion, collapsible). Enter / Space toggle, arrow keys move between headers.
*/
function Accordion({ className, ...props }) {
	return /* @__PURE__ */ jsx(RadixAccordion.Root, {
		type: "single",
		collapsible: true,
		className: cx(Accordion_module_default.root, className),
		...props
	});
}
function AccordionItem({ className, ...props }) {
	return /* @__PURE__ */ jsx(RadixAccordion.Item, {
		className: cx(Accordion_module_default.item, className),
		...props
	});
}
function AccordionTrigger({ start, end, level = 3, className, children, ...props }) {
	const Heading = `h${level}`;
	return /* @__PURE__ */ jsx(RadixAccordion.Header, {
		asChild: true,
		children: /* @__PURE__ */ jsx(Heading, {
			className: Accordion_module_default.header,
			children: /* @__PURE__ */ jsxs(RadixAccordion.Trigger, {
				className: cx(Accordion_module_default.trigger, className),
				...props,
				children: [
					start && /* @__PURE__ */ jsx("span", {
						className: Accordion_module_default.start,
						children: start
					}),
					/* @__PURE__ */ jsx("span", {
						className: Accordion_module_default.label,
						children
					}),
					end && /* @__PURE__ */ jsx("span", {
						className: Accordion_module_default.end,
						children: end
					}),
					/* @__PURE__ */ jsx("svg", {
						className: Accordion_module_default.chevron,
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
			})
		})
	});
}
function AccordionContent({ className, children, ...props }) {
	return /* @__PURE__ */ jsx(RadixAccordion.Content, {
		className: cx(Accordion_module_default.content, className),
		...props,
		children: /* @__PURE__ */ jsx("div", {
			className: Accordion_module_default.inner,
			children
		})
	});
}
export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };

//# sourceMappingURL=Accordion.js.map