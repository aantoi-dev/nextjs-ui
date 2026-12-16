// src/utils/cx.ts
/** Joins truthy class names. */
function cx(...classes) {
	return classes.filter(Boolean).join(" ");
}
export { cx };

//# sourceMappingURL=cx.js.map