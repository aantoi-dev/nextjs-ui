"use client";

import * as RadixSelect from "@radix-ui/react-select";
import { useId, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./Select.module.css";

export type SelectSize = "sm" | "md" | "lg";

export interface SelectOption {
  /** Non-empty value. */
  value: string;
  /** Text shown in the list and in the button once chosen. */
  label: string;
  /** Second line, in the list only, e.g. "2 reps en réserve". */
  description?: string;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  /** Chosen value (controlled); `""` shows the placeholder. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Label of the field, always given for screen readers. */
  label: ReactNode;
  /** Keeps the label for screen readers only. @default false */
  hideLabel?: boolean;
  /** Text shown in grey before a choice, e.g. the expected value. */
  placeholder?: ReactNode;
  /** Small title at the top of the list, e.g. "Effort perçu". */
  menuTitle?: ReactNode;
  /** Note at the right of the title, e.g. "cible 8". */
  menuHint?: ReactNode;
  /** Monospaced digits in the button and the list. @default false */
  mono?: boolean;
  /** Height: sm 2rem, md 2.5rem, lg 2.75rem (touch). @default "md" */
  size?: SelectSize;
  disabled?: boolean;
  required?: boolean;
  /** Form field name: a hidden input carries the value. */
  name?: string;
  id?: string;
  className?: string;
}

function Chevron() {
  return (
    <svg className={styles.chevron} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Compact select (Radix Select): a button that opens a list of options with an
 * optional description each. Typing jumps to an option; arrows, Enter, Escape
 * work as in a native select. Client component.
 */
export function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  label,
  hideLabel = false,
  placeholder,
  menuTitle,
  menuHint,
  mono = false,
  size = "md",
  disabled,
  required,
  name,
  id,
  className,
}: SelectProps) {
  const generatedId = useId();
  const triggerId = id ?? generatedId;
  return (
    <div className={cx(styles.field, className)}>
      <label htmlFor={triggerId} className={hideLabel ? styles.srOnly : styles.label}>
        {label}
      </label>
      <RadixSelect.Root
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        disabled={disabled}
        required={required}
        name={name}
      >
        <RadixSelect.Trigger
          id={triggerId}
          className={cx(styles.trigger, styles[size], mono && styles.mono)}
        >
          <span className={styles.value}>
            <RadixSelect.Value placeholder={placeholder} />
          </span>
          <RadixSelect.Icon asChild>
            <Chevron />
          </RadixSelect.Icon>
        </RadixSelect.Trigger>
        <RadixSelect.Portal>
          <RadixSelect.Content
            className={cx(styles.menu, mono && styles.mono)}
            position="popper"
            sideOffset={6}
            align="start"
            collisionPadding={8}
          >
            {(menuTitle || menuHint) && (
              <div className={styles.menuHead} aria-hidden="true">
                <span className={styles.menuTitle}>{menuTitle}</span>
                <span className={styles.menuHint}>{menuHint}</span>
              </div>
            )}
            <RadixSelect.Viewport className={styles.viewport}>
              {options.map((option) => (
                <RadixSelect.Item
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className={styles.item}
                >
                  <RadixSelect.ItemText>
                    <span className={styles.itemLabel}>{option.label}</span>
                  </RadixSelect.ItemText>
                  {option.description && (
                    <span className={styles.itemDescription}>{option.description}</span>
                  )}
                  <RadixSelect.ItemIndicator className={styles.indicator}>
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M3.5 8.5l3 3 6-7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </RadixSelect.ItemIndicator>
                </RadixSelect.Item>
              ))}
            </RadixSelect.Viewport>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root>
    </div>
  );
}
