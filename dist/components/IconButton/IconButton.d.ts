import type { ComponentPropsWithRef, ReactNode } from "react";
export type IconButtonVariant = "ghost" | "secondary" | "overlay";
export type IconButtonSize = "sm" | "md" | "lg";
export interface IconButtonProps extends Omit<ComponentPropsWithRef<"button">, "children"> {
    /** Accessible name, required since the button shows only an icon. */
    label: string;
    /** The icon (an inline SVG sized at 1em works best). */
    icon: ReactNode;
    /**
     * `ghost`: transparent, for toolbars. `secondary`: bordered. `overlay`: round and
     * translucent with a blur, for use on top of a photo (e.g. in `HeroBanner`).
     * @default "ghost"
     */
    variant?: IconButtonVariant;
    /** sm 2rem, md 2.5rem, lg 3rem. @default "md" */
    size?: IconButtonSize;
}
/** Button that shows only an icon. Server-compatible. */
export declare function IconButton({ label, icon, variant, size, className, type, ...props }: IconButtonProps): import("react").JSX.Element;
