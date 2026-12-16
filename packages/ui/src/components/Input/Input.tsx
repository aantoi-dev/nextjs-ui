"use client";

import { useId, type ComponentPropsWithRef, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./Input.module.css";

export type InputSize = "sm" | "md" | "lg";

export interface InputProps extends Omit<ComponentPropsWithRef<"input">, "size"> {
  /** Visible label, associated with the input. */
  label?: ReactNode;
  /** Help text shown under the field (hidden when `error` is set). */
  hint?: ReactNode;
  /** Error message; marks the field `aria-invalid`. */
  error?: ReactNode;
  /** @default "md" */
  size?: InputSize;
  /** Class applied to the wrapper element (the `className` prop targets the <input>). */
  wrapperClassName?: string;
}

/**
 * Text field with label, hint and error wired up for accessibility
 * (`aria-describedby`, `aria-invalid`). Client component.
 */
export function Input({
  id,
  label,
  hint,
  error,
  size = "md",
  className,
  wrapperClassName,
  required,
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;
  const hasError = Boolean(error);

  const describedBy =
    [ariaDescribedBy, hasError ? errorId : hint ? hintId : undefined].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className={cx(styles.field, wrapperClassName)}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
          {required && (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <input
        id={inputId}
        required={required}
        aria-invalid={hasError || undefined}
        aria-describedby={describedBy}
        data-size={size}
        className={cx(styles.input, styles[size], hasError && styles.invalid, className)}
        {...props}
      />
      {hasError ? (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className={styles.hint}>
            {hint}
          </p>
        )
      )}
    </div>
  );
}
