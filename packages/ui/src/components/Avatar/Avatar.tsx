"use client";

import { useState, type ComponentPropsWithRef } from "react";
import { cx } from "../../utils/cx";
import styles from "./Avatar.module.css";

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
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}

/** Round profile picture with an initials fallback. */
export function Avatar({
  name,
  src,
  size = "md",
  decorative = false,
  className,
  ...props
}: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src) && failedSrc !== src;

  return (
    <span
      data-size={size}
      className={cx(styles.avatar, styles[size], className)}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": name })}
      {...props}
    >
      {showImage ? (
        <img src={src} alt="" className={styles.image} onError={() => setFailedSrc(src ?? null)} />
      ) : (
        <span className={styles.initials} aria-hidden="true">
          {getInitials(name)}
        </span>
      )}
    </span>
  );
}
