"use client";
import { useEffect, useLayoutEffect, useRef } from "react";
import { cx } from "../../utils/cx.js";
import Chat_module_default from "./Chat.module.css.js";
import { jsx } from "react/jsx-runtime";
// src/components/Chat/MessageList.tsx
/** Distance from the bottom, in px, under which the list counts as "at the end". */
var NEAR_END = 80;
var useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
/**
* Scrolling column of messages, oldest at the top. It opens at the end, and keeps
* following new messages while the reader is at the end, but never pulls them
* down while they read older ones. A `role="log"` announces what arrives.
*/
function MessageList({ children, label = "Messages", onReachStart, onScroll, className, ...props }) {
	const ref = useRef(null);
	const atEnd = useRef(true);
	useIsoLayoutEffect(() => {
		const el = ref.current;
		if (el && atEnd.current) el.scrollTop = el.scrollHeight;
	});
	const handleScroll = (event) => {
		const el = event.currentTarget;
		atEnd.current = el.scrollHeight - el.scrollTop - el.clientHeight < NEAR_END;
		if (el.scrollTop === 0) onReachStart?.();
		onScroll?.(event);
	};
	return /* @__PURE__ */ jsx("div", {
		ref,
		role: "log",
		"aria-label": label,
		tabIndex: 0,
		onScroll: handleScroll,
		className: cx(Chat_module_default.list, className),
		...props,
		children: /* @__PURE__ */ jsx("div", {
			className: Chat_module_default.listInner,
			children
		})
	});
}
export { MessageList };

//# sourceMappingURL=MessageList.js.map