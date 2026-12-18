import type { ComponentPropsWithRef, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./IconButton.module.css";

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
export function IconButton({
  label,
  icon,
  variant = "ghost",
  size = "md",
  className,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cx(styles.button, styles[variant], styles[size], className)}
      {...props}
    >
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
    </button>
  );
}
