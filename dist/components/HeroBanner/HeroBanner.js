import { cx } from "../../utils/cx.js";
import HeroBanner_module_default from "./HeroBanner.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/HeroBanner/HeroBanner.tsx
/**
* Wide banner with a photo, a dark gradient for legibility and the text at the
* bottom. Optional arrows on the sides and an `aside`. Server-compatible.
*/
function HeroBanner({ title, titleAs: Title = "h1", eyebrow, description, meta, src, alt = "", media, aside, previous, next, className, ...rest }) {
	const hasArrows = Boolean(previous || next);
	return /* @__PURE__ */ jsxs("section", {
		className: cx(HeroBanner_module_default.root, className),
		"data-arrows": hasArrows || void 0,
		"data-aside": aside ? "" : void 0,
		...rest,
		children: [/* @__PURE__ */ jsxs("div", {
			className: HeroBanner_module_default.media,
			children: [
				media ? /* @__PURE__ */ jsx("div", {
					className: HeroBanner_module_default.image,
					children: media
				}) : src && /* @__PURE__ */ jsx("img", {
					className: HeroBanner_module_default.image,
					src,
					alt
				}),
				/* @__PURE__ */ jsx("div", {
					className: HeroBanner_module_default.scrim,
					"aria-hidden": "true"
				}),
				previous && /* @__PURE__ */ jsx("div", {
					className: HeroBanner_module_default.previous,
					children: previous
				}),
				next && /* @__PURE__ */ jsx("div", {
					className: HeroBanner_module_default.next,
					children: next
				}),
				/* @__PURE__ */ jsxs("div", {
					className: HeroBanner_module_default.content,
					children: [
						eyebrow && /* @__PURE__ */ jsx("span", {
							className: HeroBanner_module_default.eyebrow,
							children: eyebrow
						}),
						/* @__PURE__ */ jsx(Title, {
							className: HeroBanner_module_default.title,
							children: title
						}),
						description && /* @__PURE__ */ jsx("p", {
							className: HeroBanner_module_default.description,
							children: description
						}),
						meta && /* @__PURE__ */ jsx("div", {
							className: HeroBanner_module_default.meta,
							children: meta
						})
					]
				})
			]
		}), aside && /* @__PURE__ */ jsx("div", {
			className: HeroBanner_module_default.aside,
			children: aside
		})]
	});
}
/** Translucent pill for the `meta` row of a `HeroBanner`. */
function HeroBannerChip({ icon, className, children, ...rest }) {
	return /* @__PURE__ */ jsxs("span", {
		className: cx(HeroBanner_module_default.chip, className),
		...rest,
		children: [icon && /* @__PURE__ */ jsx("span", {
			className: HeroBanner_module_default.chipIcon,
			"aria-hidden": "true",
			children: icon
		}), children]
	});
}
export { HeroBanner, HeroBannerChip };

//# sourceMappingURL=HeroBanner.js.map