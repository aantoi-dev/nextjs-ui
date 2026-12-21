import type { ReactNode } from "react";
import type { IconComponent } from "./Icon";
export interface HeroBannerProps {
    title: string;
    /** Small mono line above the title, e.g. "Programme force". */
    eyebrow?: string;
    description?: string;
    /** A row under the description, typically `HeroBannerChip`s. */
    meta?: ReactNode;
    /** Background covering the banner, e.g. an image. A warm gradient when missing. */
    media?: ReactNode;
    /** Content under the photo, e.g. a `Progress` and a `Button`. */
    aside?: ReactNode;
    /** Element at the top left, e.g. `<IconButton variant="overlay" …/>`. */
    previous?: ReactNode;
    /** Element at the top right. */
    next?: ReactNode;
}
/** Banner with a photo, a dark gradient for legibility and the text at the bottom. */
export declare function HeroBanner({ title, eyebrow, description, meta, media, aside, previous, next, }: HeroBannerProps): import("react").JSX.Element;
/** Translucent pill for the `meta` row of a `HeroBanner`. */
export declare function HeroBannerChip({ icon: Icon, children, }: {
    icon?: IconComponent;
    children: string;
}): import("react").JSX.Element;
