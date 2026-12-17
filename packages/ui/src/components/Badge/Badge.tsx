import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import styles from "./Badge.module.css";

export type BadgeVariant = "neutral" | "accent" | "success" | "danger" | "outline";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Color of the badge. @default "neutral" */
  variant?: BadgeVariant;
  /** Shows a small colored dot before the label. @default false */
  dot?: boolean;
}

/** Small status pill, e.g. "En cours" or "Terminé" in a table cell. */
export function Badge({
  variant = "neutral",
  dot = false,
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span className={cx(styles.badge, styles[variant], className)} {...rest}>
      {dot && <span className={styles.dot} aria-hidden="true" />}
      {children}
    </span>
  );
}
