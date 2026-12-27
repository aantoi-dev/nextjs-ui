import { jsx } from "react/jsx-runtime";
// src/components/Chat/linkify.tsx
/** Web addresses: with a scheme, or starting with "www.". */
var URL_RE = /\b(?:https?:\/\/|www\.)[^\s<>"]+/gi;
/** Punctuation that ends a sentence rather than the address. */
var TRAILING = /[.,;:!?)\]}'"»]+$/;
/**
* Splits a message into text and links: every web address becomes a link that
* opens in a new tab. Line breaks are kept by the bubble (`white-space: pre-wrap`).
* Only `http`, `https` and `www.` addresses become links, never another scheme.
*/
function linkify(text, linkClassName) {
	const out = [];
	let last = 0;
	for (const match of text.matchAll(URL_RE)) {
		const start = match.index;
		const url = match[0].replace(TRAILING, "");
		if (start > last) out.push(text.slice(last, start));
		const href = url.startsWith("www.") ? `https://${url}` : url;
		out.push(/* @__PURE__ */ jsx("a", {
			href,
			target: "_blank",
			rel: "noopener noreferrer",
			className: linkClassName,
			children: url
		}, start));
		last = start + url.length;
	}
	if (last < text.length) out.push(text.slice(last));
	return out;
}
export { linkify };

//# sourceMappingURL=linkify.js.map