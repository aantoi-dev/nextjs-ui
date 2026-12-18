import type { HTMLAttributes, ReactNode } from "react";
export interface HeroBannerProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
    /** Main title. */
    title: ReactNode;
    /** Heading level of the title. @default "h1" */
    titleAs?: "h1" | "h2";
    /** Small mono line above the title, e.g. "Programme force". */
    eyebrow?: ReactNode;
    /** Text under the title. */
    description?: ReactNode;
    /** A row under the description, typically `HeroBannerChip`s. */
    meta?: ReactNode;
    /** Photo URL. Use `media` instead to pass your own element (e.g. next/image with `fill`). */
    src?: string;
    /** Alternative text of `src`. Empty by default: the photo is decorative. */
    alt?: string;
    /** Custom background element, covering the banner. Takes precedence over `src`. */
    media?: ReactNode;
    /**
     * Content on the right of the photo on larger screens (e.g. a `Progress` and a
     * `Button`), moved under the photo on phones. Inside the photo it is styled for a
     * dark background.
     */
    aside?: ReactNode;
    /** Element at the left edge, e.g. `<IconButton variant="overlay" …/>`. */
    previous?: ReactNode;
    /** Element at the right edge. */
    next?: ReactNode;
}
/**
 * Wide banner with a photo, a dark gradient for legibility and the text at the
 * bottom. Optional arrows on the sides and an `aside`. Server-compatible.
 */
export declare function HeroBanner({ title, titleAs: Title, eyebrow, description, meta, src, alt, media, aside, previous, next, className, ...rest }: HeroBannerProps): import("react").JSX.Element;
export interface HeroBannerChipProps extends HTMLAttributes<HTMLSpanElement> {
    /** Small icon before the text. */
    icon?: ReactNode;
}
/** Translucent pill for the `meta` row of a `HeroBanner`. */
export declare function HeroBannerChip({ icon, className, children, ...rest }: HeroBannerChipProps): import("react").JSX.Element;
