"use client";

import { useId, type ComponentPropsWithRef, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./Checkbox.module.css";

export type CheckboxShape = "square" | "round";
export type CheckboxSize = "sm" | "md" | "lg";

export interface CheckboxProps extends Omit<ComponentPropsWithRef<"input">, "size" | "type"> {
  /** Label, always given for screen readers. */
  label: ReactNode;
  /**
   * Keeps the label for screen readers only. The clickable area then grows to
   * 2.75rem around the box, for touch.
   * @default false
   */
  hideLabel?: boolean;
  /** `round` suits "done" toggles, e.g. a set of an exercise. @default "square" */
  shape?: CheckboxShape;
  /** Box size: sm 1rem, md 1.375rem, lg 1.625rem. @default "md" */
  size?: CheckboxSize;
  /** Class of the wrapper (the `className` prop targets the <input>). */
  wrapperClassName?: string;
}

/** Native checkbox with a custom box. Works in forms and with `checked` / `onChange`. */
export function Checkbox({
  label,
  hideLabel = false,
  shape = "square",
  size = "md",
  id,
  className,
  wrapperClassName,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <span
      className={cx(
        styles.root,
        styles[size],
        styles[shape],
        hideLabel && styles.iconOnly,
        wrapperClassName,
      )}
    >
      <span className={styles.control}>
        <input id={inputId} type="checkbox" className={cx(styles.input, className)} {...props} />
        <span className={styles.box} aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="none">
            <path
              d="M3.5 8.5l3 3 6-7"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
      <label htmlFor={inputId} className={hideLabel ? styles.srOnly : styles.label}>
        {label}
      </label>
    </span>
  );
}
