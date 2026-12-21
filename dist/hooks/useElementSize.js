"use client";
import { useCallback, useRef, useState } from "react";
// src/hooks/useElementSize.ts
/**
* Size of an element, followed with a ResizeObserver. Returns a callback ref to
* attach and the last measured size (0 × 0 until measured, e.g. on the server).
*/
function useElementSize() {
	const [size, setSize] = useState({
		width: 0,
		height: 0
	});
	const observer = useRef(null);
	return [useCallback((node) => {
		observer.current?.disconnect();
		observer.current = null;
		if (!node) return;
		const measure = () => {
			const rect = node.getBoundingClientRect();
			setSize((prev) => prev.width === rect.width && prev.height === rect.height ? prev : {
				width: rect.width,
				height: rect.height
			});
		};
		measure();
		if (typeof ResizeObserver !== "undefined") {
			observer.current = new ResizeObserver(measure);
			observer.current.observe(node);
		}
	}, []), size];
}
export { useElementSize };

//# sourceMappingURL=useElementSize.js.map