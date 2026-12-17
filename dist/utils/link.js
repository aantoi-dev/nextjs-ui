// src/utils/link.ts
/**
* Whether `href` should be marked active for the current location.
* "/" only matches exactly; other routes also match their sub-routes
* ("/projets" is active on "/projets/42").
*/
function isActiveHref(href, activeHref) {
	if (!activeHref) return false;
	const clean = (path) => path.length > 1 ? path.replace(/\/+$/, "") : path;
	const target = clean(href.split(/[?#]/)[0] ?? href);
	const current = clean(activeHref.split(/[?#]/)[0] ?? activeHref);
	if (target === "/") return current === "/";
	return current === target || current.startsWith(`${target}/`);
}
export { isActiveHref };

//# sourceMappingURL=link.js.map