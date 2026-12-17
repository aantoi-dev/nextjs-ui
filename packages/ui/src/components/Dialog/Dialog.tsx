"use client";

import * as RadixDialog from "@radix-ui/react-dialog";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./Dialog.module.css";

/** Root: controls open state (`open` / `onOpenChange` / `defaultOpen`). */
export const Dialog = RadixDialog.Root;
/** Element that opens the dialog. Use `asChild` to render your own button. */
export const DialogTrigger = RadixDialog.Trigger;
/** Element that closes the dialog. Use `asChild` to render your own button. */
export const DialogClose = RadixDialog.Close;

export type DialogSize = "sm" | "md" | "lg";

export interface DialogContentProps extends Omit<
  ComponentPropsWithRef<typeof RadixDialog.Content>,
  "title"
> {
  /** Accessible title (required by screen readers). */
  title: ReactNode;
  /** Optional description under the title. */
  description?: ReactNode;
  /** @default "md" */
  size?: DialogSize;
  /** Hides the top-right close button. */
  hideCloseButton?: boolean;
  /** Accessible label of the close button. @default "Fermer" */
  closeLabel?: string;
  /** Portal container (defaults to document.body). */
  container?: HTMLElement | null;
}

/** Modal panel rendered in a portal, with overlay, focus trap and Escape-to-close. */
export function DialogContent({
  title,
  description,
  size = "md",
  hideCloseButton = false,
  closeLabel = "Fermer",
  container,
  className,
  children,
  ...props
}: DialogContentProps) {
  return (
    <RadixDialog.Portal container={container}>
      <RadixDialog.Overlay className={styles.overlay} />
      <RadixDialog.Content
        className={cx(styles.content, styles[size], className)}
        {...(description ? {} : { "aria-describedby": undefined })}
        {...props}
      >
        <div className={styles.header}>
          <RadixDialog.Title className={styles.title}>{title}</RadixDialog.Title>
          {description && (
            <RadixDialog.Description className={styles.description}>
              {description}
            </RadixDialog.Description>
          )}
        </div>
        {children && <div className={styles.body}>{children}</div>}
        {!hideCloseButton && (
          <RadixDialog.Close className={styles.close} aria-label={closeLabel}>
            <svg width="1rem" height="1rem" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M4 4l8 8M12 4l-8 8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </RadixDialog.Close>
        )}
      </RadixDialog.Content>
    </RadixDialog.Portal>
  );
}

/** Right-aligned action row, typically at the bottom of a DialogContent. */
export function DialogFooter({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div className={cx(styles.footer, className)} {...props} />;
}
