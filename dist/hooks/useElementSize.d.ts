export interface ElementSize {
    width: number;
    height: number;
}
/**
 * Size of an element, followed with a ResizeObserver. Returns a callback ref to
 * attach and the last measured size (0 × 0 until measured, e.g. on the server).
 */
export declare function useElementSize<T extends Element>(): [(node: T | null) => void, ElementSize];
