"use client";
import { useState } from "react";
import { cx } from "../../utils/cx.js";
import Avatar_module_default from "./Avatar.module.css.js";
import { jsx } from "react/jsx-runtime";
// src/components/Avatar/Avatar.tsx
/** Initials from a name: "Ada Lovelace" → "AL", "ada" → "A". */
function getInitials(name) {
	const parts = name.trim().split(/\s+/).filter(Boolean);
	return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1]?.[0] ?? "" : "")).toUpperCase();
}
/** Round profile picture with an initials fallback. */
function Avatar({ name, src, size = "md", decorative = false, className, ...props }) {
	const [failedSrc, setFailedSrc] = useState(null);
	const showImage = Boolean(src) && failedSrc !== src;
	return /* @__PURE__ */ jsx("span", {
		"data-size": size,
		className: cx(Avatar_module_default.avatar, Avatar_module_default[size], className),
		...decorative ? { "aria-hidden": true } : {
			role: "img",
			"aria-label": name
		},
		...props,
		children: showImage ? /* @__PURE__ */ jsx("img", {
			src,
			alt: "",
			className: Avatar_module_default.image,
			onError: () => setFailedSrc(src ?? null)
		}) : /* @__PURE__ */ jsx("span", {
			className: Avatar_module_default.initials,
			"aria-hidden": "true",
			children: getInitials(name)
		})
	});
}
export { Avatar, getInitials };

//# sourceMappingURL=Avatar.js.map