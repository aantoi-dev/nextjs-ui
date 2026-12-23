"use client";

import * as RadixTabs from "@radix-ui/react-tabs";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./DetailPanes.module.css";

export interface DetailPane {
  value: string;
  /** Tab label, and column title when the panes sit side by side. */
  label: string;
  content: ReactNode;
  /** Share of the width when side by side. @default 1 */
  grow?: number;
}

export interface DetailPanesProps extends Omit<
  ComponentPropsWithRef<typeof RadixTabs.Root>,
  "children" | "orientation"
> {
  panes: DetailPane[];
  /** Accessible name of the tab list, e.g. "Détail du développé couché". */
  label: string;
  /** Heading level of the column titles. @default 4 */
  level?: 3 | 4 | 5;
}

/**
 * A few sections of detail, e.g. inside an open `ExpandableCard`: side by side
 * when their container is at least 40rem wide, otherwise behind segmented tabs.
 * Every pane stays mounted, so what is typed in one survives a tab change.
 */
export function DetailPanes({
  panes,
  label,
  level = 4,
  defaultValue,
  className,
  ...props
}: DetailPanesProps) {
  const Heading = `h${level}` as "h4";
  return (
    <RadixTabs.Root
      className={cx(styles.root, className)}
      defaultValue={defaultValue ?? panes[0]?.value}
      {...props}
    >
      <RadixTabs.List aria-label={label} className={styles.list}>
        {panes.map((pane) => (
          <RadixTabs.Trigger key={pane.value} value={pane.value} className={styles.tab}>
            {pane.label}
          </RadixTabs.Trigger>
        ))}
      </RadixTabs.List>
      <div className={styles.panes}>
        {panes.map((pane) => (
          <RadixTabs.Content
            key={pane.value}
            value={pane.value}
            forceMount
            className={styles.pane}
            style={{ flexGrow: pane.grow ?? 1 }}
          >
            <Heading className={styles.title}>{pane.label}</Heading>
            {pane.content}
          </RadixTabs.Content>
        ))}
      </div>
    </RadixTabs.Root>
  );
}
