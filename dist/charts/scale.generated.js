// Generated from packages/ui/src/charts/scale.ts by scripts/build-tokens.mjs. Do not edit.
/** Geometry helpers shared by the charts. Pure functions, no DOM. */
/** A "nice" step (1, 2, 2.5 or 5 × 10ⁿ) so that about `count` steps cover `span`. */
export function niceStep(span, count = 4) {
    if (!(span > 0))
        return 1;
    const raw = span / Math.max(count, 1);
    const power = 10 ** Math.floor(Math.log10(raw));
    const unit = raw / power;
    const nice = unit <= 1 ? 1 : unit <= 2 ? 2 : unit <= 2.5 ? 2.5 : unit <= 5 ? 5 : 10;
    return nice * power;
}
/** Evenly spaced round ticks covering [min, max], ends included. */
export function niceTicks(min, max, count = 4) {
    if (min === max) {
        const pad = Math.abs(min) * 0.1 || 1;
        min -= pad;
        max += pad;
    }
    const step = niceStep(max - min, count);
    const start = Math.floor(min / step) * step;
    const end = Math.ceil(max / step) * step;
    const ticks = [];
    for (let v = start; v <= end + step / 2; v += step)
        ticks.push(round(v));
    return ticks;
}
function round(v) {
    return Math.round(v * 1e6) / 1e6;
}
export function bandScale(count, start, end) {
    const n = Math.max(count, 1);
    const slot = (end - start) / n;
    return {
        slot,
        center: (i) => start + slot * (i + 0.5),
        indexAt: (x) => Math.min(n - 1, Math.max(0, Math.floor((x - start) / slot))),
    };
}
/** Linear scale from the value domain to pixels (y grows downwards). */
export function linearScale([d0, d1], [r0, r1]) {
    const span = d1 - d0 || 1;
    return (v) => r0 + ((v - d0) / span) * (r1 - r0);
}
/** Every how many categories an axis label fits, given the room per label. */
export function labelEvery(count, width, minGap) {
    if (count <= 1 || width <= 0)
        return 1;
    const fit = Math.max(1, Math.floor(width / minGap));
    return Math.max(1, Math.ceil(count / fit));
}
/** Indexes that get an axis label: every `every`, always the last, never one too close to it. */
export function labelIndexes(count, every) {
    const last = count - 1;
    const out = [];
    for (let i = 0; i < count; i += every) {
        if (i === last || last - i >= every)
            out.push(i);
    }
    if (count > 0 && out[out.length - 1] !== last)
        out.push(last);
    return out;
}
/** Position of an axis label: centred on its category, unless it would leave the plot. */
export function labelPosition(center, width) {
    const half = 24;
    return center + half > width
        ? { x: width, textAnchor: "end" }
        : { x: center, textAnchor: "middle" };
}
const defaultFormatter = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });
/** Default number format: French, at most one decimal. */
export function formatNumber(value) {
    return defaultFormatter.format(value);
}
