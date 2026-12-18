"use client";
import { useCallback, useState } from "react";
// src/hooks/useControllableState.ts
/**
* State that a parent may control: `value` wins when defined, otherwise the
* component keeps its own state starting at `defaultValue`. `onChange` is called
* on every change either way.
*/
function useControllableState(value, defaultValue, onChange) {
	const [inner, setInner] = useState(defaultValue);
	const controlled = value !== void 0;
	const set = useCallback((next) => {
		if (!controlled) setInner(next);
		onChange?.(next);
	}, [controlled, onChange]);
	return [controlled ? value : inner, set];
}
export { useControllableState };

//# sourceMappingURL=useControllableState.js.map