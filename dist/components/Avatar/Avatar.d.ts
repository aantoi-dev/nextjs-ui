import { type ComponentPropsWithRef } from "react";
export type AvatarSize = "sm" | "md" | "lg";
export interface AvatarProps extends Omit<ComponentPropsWithRef<"span">, "children"> {
    /** Person's name: used for the alt text and the initials fallback. */
    name: string;
    /** Image URL. Falls back to initials when missing or when it fails to load. */
    src?: string;
    /** @default "md" */
    size?: AvatarSize;
    /** Hides the avatar from assistive tech (e.g. when a parent already has a label). */
    decorative?: boolean;
}
/** Initials from a name: "Ada Lovelace" → "AL", "ada" → "A". */
export declare function getInitials(name: string): string;
/** Round profile picture with an initials fallback. */
export declare function Avatar({ name, src, size, decorative, className, ...props }: AvatarProps): import("react").JSX.Element;
