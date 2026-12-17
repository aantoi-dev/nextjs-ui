"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Popover from "@radix-ui/react-popover";
import { useId } from "react";
import { cx } from "../../utils/cx";
import styles from "./DataTable.module.css";
import type { DataTableFilterOption } from "./types";

function Chevron() {
  return (
    <svg className={styles.chipChevron} viewBox="0 0 16 16" fill="none" aria-hidden="true">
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

function chipText(header: string, summary: string | null) {
  return summary ? (
    <>
      {header} : <span className={styles.chipValue}>{summary}</span>
    </>
  ) : (
    header
  );
}

export interface SelectFilterProps {
  header: string;
  options: DataTableFilterOption[];
  value: string[];
  onChange: (value: string[]) => void;
}

/** Toolbar chip with a checkbox menu of values. */
export function SelectFilter({ header, options, value, onChange }: SelectFilterProps) {
  const active = value.length > 0;
  const summary = active
    ? options
        .filter((option) => value.includes(option.value))
        .map((option) => option.label)
        .join(", ") || value.join(", ")
    : null;

  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger className={cx(styles.chip, active && styles.chipActive)}>
        {chipText(header, summary)}
        <Chevron />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className={styles.menu}
          align="start"
          sideOffset={6}
          collisionPadding={8}
        >
          {options.map((option) => {
            const checked = value.includes(option.value);
            return (
              <DropdownMenu.CheckboxItem
                key={option.value}
                className={styles.menuItem}
                checked={checked}
                onSelect={(event) => event.preventDefault()}
                onCheckedChange={(next) =>
                  onChange(
                    next ? [...value, option.value] : value.filter((v) => v !== option.value),
                  )
                }
              >
                <span className={styles.menuCheck} aria-hidden="true">
                  <DropdownMenu.ItemIndicator>
                    <svg viewBox="0 0 16 16" fill="none">
                      <path
                        d="M3.5 8.5l3 3 6-7"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </DropdownMenu.ItemIndicator>
                </span>
                {option.label}
              </DropdownMenu.CheckboxItem>
            );
          })}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

export interface TextFilterProps {
  header: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
}

/** Toolbar chip with a small text field. */
export function TextFilter({ header, value, placeholder, onChange }: TextFilterProps) {
  const id = useId();
  const active = value.trim().length > 0;

  return (
    <Popover.Root>
      <Popover.Trigger className={cx(styles.chip, active && styles.chipActive)}>
        {chipText(header, active ? `« ${value.trim()} »` : null)}
        <Chevron />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          className={styles.popover}
          align="start"
          sideOffset={6}
          collisionPadding={8}
        >
          <label className={styles.popoverLabel} htmlFor={id}>
            {header}
          </label>
          <input
            id={id}
            className={styles.input}
            type="text"
            value={value}
            placeholder={placeholder}
            onChange={(event) => onChange(event.target.value)}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
