"use client";

import * as RadixDialog from "@radix-ui/react-dialog";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useControllableState } from "../../hooks/useControllableState";
import { cx } from "../../utils/cx";
import { Button } from "../Button/Button";
import styles from "./EditPanel.module.css";

export type EditPanelSize = "sm" | "md" | "lg";

export interface EditPanelLabels {
  close: string;
  unsavedTitle: string;
  unsavedDescription: string;
  discard: string;
  keepEditing: string;
  saving: string;
}

const defaultLabels: EditPanelLabels = {
  close: "Fermer",
  unsavedTitle: "Modifications non enregistrées",
  unsavedDescription: "Si vous fermez maintenant, vos changements seront perdus.",
  discard: "Quitter sans enregistrer",
  keepEditing: "Continuer l'édition",
  saving: "Enregistrement en cours…",
};

export interface EditPanelProps {
  /** Whether the panel is open (controlled). */
  open?: boolean;
  defaultOpen?: boolean;
  /** Called when the panel opens or closes, after any unsaved-changes confirmation. */
  onOpenChange?: (open: boolean) => void;
  /** Element that opens the panel (rendered as is, e.g. a Button). */
  trigger?: ReactNode;

  /** Panel title, always visible in the header. */
  title: ReactNode;
  /** Small text above the title, e.g. "Modifier le projet". */
  eyebrow?: ReactNode;
  /** Line under the title. */
  description?: ReactNode;

  /** Width on larger screens: sm 24rem, md 32rem, lg 48rem. Full screen on phones. @default "md" */
  size?: EditPanelSize;

  /**
   * The form has unsaved changes: closing (Escape, click outside, close button,
   * `EditPanelClose`) first shows a confirmation banner.
   */
  dirty?: boolean;
  /** Called when the user confirms leaving without saving, before the panel closes. */
  onDiscard?: () => void;
  /**
   * Saving in progress: the panel cannot be closed and its fields and buttons are
   * disabled. Give your submit button `loading` to show the spinner.
   */
  submitting?: boolean;

  /**
   * Wraps the body and the footer in a `<form>` with this submit handler, so a
   * `type="submit"` button in the footer submits the fields of the body.
   */
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
  /**
   * Turns off the browser's own validation of that form (`noValidate`), for forms
   * that validate in JavaScript and show their own messages. Needs `onSubmit`.
   * @default false
   */
  noValidate?: boolean;
  /** Action buttons, in a footer that stays at the bottom while the body scrolls. */
  footer?: ReactNode;
  /** Panel body, typically the form fields. */
  children?: ReactNode;

  /** Texts of the panel, French by default. */
  labels?: Partial<EditPanelLabels>;
  className?: string;
}

/** Closes the panel, going through the unsaved-changes confirmation. Use `asChild` for your own button. */
export const EditPanelClose = RadixDialog.Close;

function CloseIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function WarningIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 2.5l6 11H2l6-11zM8 6.5v3M8 11.6v.1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Modal panel that slides in from the right to hold a form: fixed header and
 * footer, scrolling body, unsaved-changes confirmation and a locked saving state.
 * Full screen on phones (below 48rem).
 */
export function EditPanel({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  trigger,
  title,
  eyebrow,
  description,
  size = "md",
  dirty = false,
  onDiscard,
  submitting = false,
  onSubmit,
  noValidate = false,
  footer,
  children,
  labels: labelsProp,
  className,
}: EditPanelProps) {
  const labels = { ...defaultLabels, ...labelsProp };
  const [open, setOpen] = useControllableState(openProp, defaultOpen, onOpenChange);
  const [confirming, setConfirming] = useState(false);
  const keepEditingRef = useRef<HTMLButtonElement>(null);
  const id = useId();

  // Reset the confirmation whenever the panel is closed or the form is clean again.
  if (confirming && (!open || !dirty)) setConfirming(false);

  useEffect(() => {
    if (confirming) keepEditingRef.current?.focus();
  }, [confirming]);

  const requestOpenChange = (next: boolean) => {
    if (next) return setOpen(true);
    if (submitting) return;
    if (dirty) return setConfirming(true);
    setOpen(false);
  };

  const discard = () => {
    setConfirming(false);
    onDiscard?.();
    setOpen(false);
  };

  const content = (
    <fieldset className={styles.fieldset} disabled={submitting}>
      <div className={styles.body}>{children}</div>
      {confirming ? (
        <div
          className={styles.confirm}
          role="alertdialog"
          aria-labelledby={`${id}-unsaved`}
          aria-describedby={`${id}-unsaved-desc`}
        >
          <div className={styles.confirmText}>
            <span className={styles.confirmIcon}>
              <WarningIcon />
            </span>
            <div>
              <p id={`${id}-unsaved`} className={styles.confirmTitle}>
                {labels.unsavedTitle}
              </p>
              <p id={`${id}-unsaved-desc`} className={styles.confirmDescription}>
                {labels.unsavedDescription}
              </p>
            </div>
          </div>
          <div className={styles.confirmActions}>
            <Button variant="ghost" className={styles.discard} onClick={discard}>
              {labels.discard}
            </Button>
            <Button ref={keepEditingRef} onClick={() => setConfirming(false)}>
              {labels.keepEditing}
            </Button>
          </div>
        </div>
      ) : (
        footer && <div className={styles.footer}>{footer}</div>
      )}
    </fieldset>
  );

  return (
    <RadixDialog.Root open={open} onOpenChange={requestOpenChange}>
      {trigger && <RadixDialog.Trigger asChild>{trigger}</RadixDialog.Trigger>}
      <RadixDialog.Portal>
        <RadixDialog.Overlay className={styles.overlay} />
        <RadixDialog.Content
          className={cx(styles.panel, styles[size], className)}
          aria-busy={submitting || undefined}
          {...(description ? {} : { "aria-describedby": undefined })}
          onEscapeKeyDown={(event) => {
            // Escape on the banner means "keep editing".
            if (confirming) {
              event.preventDefault();
              setConfirming(false);
            }
          }}
        >
          <div className={styles.header}>
            <div className={styles.titles}>
              {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
              <RadixDialog.Title className={styles.title}>{title}</RadixDialog.Title>
              {description && (
                <RadixDialog.Description className={styles.description}>
                  {description}
                </RadixDialog.Description>
              )}
            </div>
            <RadixDialog.Close
              className={styles.close}
              aria-label={labels.close}
              disabled={submitting}
            >
              <CloseIcon />
            </RadixDialog.Close>
          </div>

          {onSubmit ? (
            <form className={styles.main} onSubmit={onSubmit} noValidate={noValidate}>
              {content}
            </form>
          ) : (
            <div className={styles.main}>{content}</div>
          )}

          <span className={styles.srOnly} role="status">
            {submitting ? labels.saving : ""}
          </span>
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}
