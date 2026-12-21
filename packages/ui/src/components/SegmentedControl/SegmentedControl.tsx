"use client";

import { useId, type ReactNode } from "react";
import { useControllableState } from "../../hooks/useControllableState";
import { cx } from "../../utils/cx";
import styles from "./SegmentedControl.module.css";

export type SegmentedControlSize = "sm" | "md" | "lg";

export interface SegmentedControlOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SegmentedControlProps {
  options: SegmentedControlOption[];
  /** Chosen value (controlled). */
  value?: string;
  /** @default the first option */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Name of the group, always given for screen readers. */
  label: ReactNode;
  /** Keeps the label for screen readers only. @default false */
  hideLabel?: boolean;
  /** Height: sm 2.125rem, md 2.5rem, lg 2.75rem (touch). @default "md" */
  size?: SegmentedControlSize;
  /** Takes the whole width, options sharing it equally. @default false */
  fullWidth?: boolean;
  /** Form field name. @default a generated one */
  name?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * A few mutually exclusive choices shown side by side, e.g. a period. Built on
 * native radio buttons: Tab enters the group, arrow keys change the choice.
 */
export function SegmentedControl({
  options,
  value: valueProp,
  defaultValue,
  onValueChange,
  label,
  hideLabel = false,
  size = "md",
  fullWidth = false,
  name,
  disabled = false,
  className,
}: SegmentedControlProps) {
  const generated = useId();
  const groupName = name ?? generated;
  const [value, setValue] = useControllableState(
    valueProp,
    defaultValue ?? options[0]?.value ?? "",
    onValueChange,
  );
  return (
    <fieldset
      className={cx(styles.fieldset, fullWidth && styles.fullWidth, className)}
      disabled={disabled}
    >
      <legend className={hideLabel ? styles.srOnly : styles.legend}>{label}</legend>
      <div className={cx(styles.track, styles[size])}>
        {options.map((option) => (
          <label key={option.value} className={styles.option}>
            <input
              type="radio"
              className={styles.input}
              name={groupName}
              value={option.value}
              checked={value === option.value}
              disabled={option.disabled}
              onChange={() => setValue(option.value)}
            />
            <span className={styles.text}>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
