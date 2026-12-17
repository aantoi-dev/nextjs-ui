"use client";
import { useCallback, useSyncExternalStore } from "react";
// src/hooks/useMediaQuery.ts
/**
* Whether a media query matches. Returns `false` during server rendering and
* hydration, then follows the query live.
*/
function useMediaQuery(query) {
	const subscribe = useCallback((onChange) => {
		if (typeof window === "undefined" || typeof window.matchMedia !== "function") return () => {};
		const list = window.matchMedia(query);
		list.addEventListener("change", onChange);
		return () => list.removeEventListener("change", onChange);
	}, [query]);
	return useSyncExternalStore(subscribe, () => typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(query).matches, () => false);
}
export { useMediaQuery };

//# sourceMappingURL=useMediaQuery.js.map