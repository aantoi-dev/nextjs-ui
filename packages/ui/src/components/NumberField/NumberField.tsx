"use client";

import { useId, type ComponentPropsWithRef, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./NumberField.module.css";

export type NumberFieldSize = "sm" | "md" | "lg";

export interface NumberFieldProps extends Omit<ComponentPropsWithRef<"input">, "size" | "type"> {
  /** Label of the field, always given for screen readers. */
  label: ReactNode;
  /** Keeps the label for screen readers only, e.g. in a row with column headers. @default false */
  hideLabel?: boolean;
  /** Unit shown inside the field on the right, e.g. "kg" or "s". */
  suffix?: ReactNode;
  /** Height: sm 2rem, md 2.5rem, lg 2.75rem (touch). @default "md" */
  size?: NumberFieldSize;
  /** Class of the wrapper (the `className` prop targets the <input>). */
  wrapperClassName?: string;
}

/**
 * Compact numeric field: monospaced digits, a unit on the right and the
 * expected value as a grey placeholder. Uses a text input with
 * `inputMode="decimal"` so phones show a number pad and "8,5" is accepted:
 * parse the value yourself. Client component.
 */
export function NumberField({
  label,
  hideLabel = false,
  suffix,
  size = "md",
  id,
  className,
  wrapperClassName,
  inputMode = "decimal",
  ...props
}: NumberFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <div className={cx(styles.field, wrapperClassName)}>
      <label htmlFor={inputId} className={hideLabel ? styles.srOnly : styles.label}>
        {label}
      </label>
      <span className={cx(styles.control, styles[size])}>
        <input
          id={inputId}
          type="text"
          inputMode={inputMode}
          autoComplete="off"
          className={cx(styles.input, suffix != null && styles.withSuffix, className)}
          {...props}
        />
        {suffix != null && (
          <span className={styles.suffix} aria-hidden="true">
            {suffix}
          </span>
        )}
      </span>
    </div>
  );
}
