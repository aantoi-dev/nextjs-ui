/** Geometry helpers shared by the charts. Pure functions, no DOM. */
/** A "nice" step (1, 2, 2.5 or 5 × 10ⁿ) so that about `count` steps cover `span`. */
export declare function niceStep(span: number, count?: number): number;
/** Evenly spaced round ticks covering [min, max], ends included. */
export declare function niceTicks(min: number, max: number, count?: number): number[];
/** Bands of equal width between `start` and `end`, one per category. */
export interface BandScale {
    slot: number;
    center: (index: number) => number;
    /** Index of the band under `x`, clamped to the existing bands. */
    indexAt: (x: number) => number;
}
export declare function bandScale(count: number, start: number, end: number): BandScale;
/** Linear scale from the value domain to pixels (y grows downwards). */
export declare function linearScale([d0, d1]: readonly [number, number], [r0, r1]: readonly [number, number]): (value: number) => number;
/** Every how many categories an axis label fits, given the room per label. */
export declare function labelEvery(count: number, width: number, minGap: number): number;
/** Indexes that get an axis label: every `every`, always the last, never one too close to it. */
export declare function labelIndexes(count: number, every: number): number[];
/** Position of an axis label: centred on its category, unless it would leave the plot. */
export declare function labelPosition(center: number, width: number): {
    readonly x: number;
    readonly textAnchor: "end";
} | {
    readonly x: number;
    readonly textAnchor: "middle";
};
/** Default number format: French, at most one decimal. */
export declare function formatNumber(value: number): string;
