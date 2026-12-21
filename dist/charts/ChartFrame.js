"use client";
import { useId, useRef, useState } from "react";
import { useElementSize } from "../hooks/useElementSize.js";
import { cx } from "../utils/cx.js";
import Chart_module_default from "./Chart.module.css.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/charts/ChartFrame.tsx
/** Size used before the frame is measured (server rendering, tests). */
var FALLBACK = {
	width: 640,
	height: 288
};
/** Beside the point, on the side with room; kept inside the frame's width either way. */
function placeTooltip(anchor, tip, frame) {
	const gap = 14;
	const left = anchor.x + gap + tip.width <= frame.width ? anchor.x + gap : anchor.x - gap - tip.width;
	const clamp = (v, room) => Math.max(0, Math.min(v, room));
	return {
		left: clamp(left, frame.width - tip.width),
		top: clamp(anchor.y - tip.height / 2, frame.height - tip.height)
	};
}
/**
* Shared shell of the interactive charts: measures itself, draws the SVG at its
* real size, follows the pointer and the arrow keys, shows the tooltip and
* announces the active point.
*/
function ChartFrame({ label, hint, height, count, indexAt, render, className, style }) {
	const [sizeRef, measured] = useElementSize();
	const [tooltipRef, tip] = useElementSize();
	const [active, setActive] = useState(null);
	const focused = useRef(false);
	const hintId = useId();
	const size = {
		width: measured.width || FALLBACK.width,
		height: measured.height || FALLBACK.height
	};
	const current = active !== null && active < count ? active : null;
	const { svg, tooltip } = render(size, current);
	const onKeyDown = (event) => {
		if (count === 0) return;
		const last = count - 1;
		const from = current ?? last;
		let next;
		switch (event.key) {
			case "ArrowLeft":
				next = Math.max(0, from - 1);
				break;
			case "ArrowRight":
				next = Math.min(last, from + 1);
				break;
			case "Home":
				next = 0;
				break;
			case "End":
				next = last;
				break;
			case "Escape":
				next = null;
				break;
			default: return;
		}
		event.preventDefault();
		setActive(next);
	};
	const followPointer = (event) => {
		if (count === 0) return;
		const rect = event.currentTarget.getBoundingClientRect();
		const scale = rect.width ? size.width / rect.width : 1;
		setActive(indexAt((event.clientX - rect.left) * scale, size.width));
	};
	return /* @__PURE__ */ jsxs("div", {
		ref: sizeRef,
		role: "group",
		"aria-label": label,
		"aria-describedby": hintId,
		tabIndex: 0,
		className: cx(Chart_module_default.frame, className),
		style: {
			...style,
			height
		},
		onKeyDown,
		onFocus: () => {
			focused.current = true;
			setActive((a) => a ?? (count ? count - 1 : null));
		},
		onBlur: () => {
			focused.current = false;
			setActive(null);
		},
		onPointerDown: followPointer,
		onPointerMove: followPointer,
		onPointerLeave: () => {
			if (!focused.current) setActive(null);
		},
		children: [
			/* @__PURE__ */ jsx("svg", {
				className: Chart_module_default.svg,
				viewBox: `0 0 ${size.width} ${size.height}`,
				width: "100%",
				height: "100%",
				"aria-hidden": "true",
				focusable: "false",
				children: svg
			}),
			tooltip && /* @__PURE__ */ jsx("div", {
				ref: tooltipRef,
				className: Chart_module_default.tooltip,
				style: placeTooltip(tooltip, tip, size),
				"aria-hidden": "true",
				children: tooltip.content
			}),
			/* @__PURE__ */ jsx("span", {
				id: hintId,
				className: Chart_module_default.srOnly,
				children: hint
			}),
			/* @__PURE__ */ jsx("span", {
				className: Chart_module_default.srOnly,
				"aria-live": "polite",
				children: tooltip?.text ?? ""
			})
		]
	});
}
export { ChartFrame };

//# sourceMappingURL=ChartFrame.js.map