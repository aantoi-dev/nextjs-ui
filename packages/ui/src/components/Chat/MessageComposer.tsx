"use client";

import {
  useEffect,
  useId,
  useRef,
  type ComponentPropsWithRef,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { useControllableState } from "../../hooks/useControllableState";
import { cx } from "../../utils/cx";
import styles from "./Chat.module.css";

export interface MessageComposerLabels {
  /** Accessible name of the text box. @default "Message" */
  input: string;
  /** @default "Écrire un message…" */
  placeholder: string;
  /** @default "Envoyer" */
  send: string;
  /** @default "Enregistrer la modification" */
  save: string;
  /** @default "Modification du message" */
  editing: string;
  /** @default "Annuler" */
  cancel: string;
  /** @default "Entrée pour envoyer · Maj + Entrée pour aller à la ligne" */
  hint: string;
}

export interface MessageComposerProps extends Omit<
  ComponentPropsWithRef<"form">,
  "onSubmit" | "children" | "defaultValue"
> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called with the trimmed text on Enter or the send button; empty text is ignored. */
  onSubmit: (text: string) => void;
  /** Editing an existing message: shows a banner with "Annuler", and a save button. */
  editing?: boolean;
  /** Called by "Annuler" and by Escape while editing. */
  onCancelEdit?: () => void;
  disabled?: boolean;
  /** Shows the keyboard hint under the box. @default true */
  showHint?: boolean;
  /** The box grows up to this many lines, then scrolls. @default 6 */
  maxRows?: number;
  /** Puts the cursor in the box when it appears and when editing starts. */
  autoFocus?: boolean;
  labels?: Partial<MessageComposerLabels>;
  /** Extra content before the box, e.g. an attachment button. */
  start?: ReactNode;
}

const LABELS: MessageComposerLabels = {
  input: "Message",
  placeholder: "Écrire un message…",
  send: "Envoyer",
  save: "Enregistrer la modification",
  editing: "Modification du message",
  cancel: "Annuler",
  hint: "Entrée pour envoyer · Maj + Entrée pour aller à la ligne",
};

/**
 * Text box for a message: Enter sends, Shift + Enter breaks the line, and the box
 * grows with the text. While `editing`, a banner offers to cancel (Escape too).
 * The text is cleared after a send when the component holds its own value.
 */
export function MessageComposer({
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onSubmit,
  editing = false,
  onCancelEdit,
  disabled = false,
  showHint = true,
  maxRows = 6,
  autoFocus = false,
  labels,
  start,
  className,
  ...props
}: MessageComposerProps) {
  const l = { ...LABELS, ...labels };
  const [value, setValue] = useControllableState(valueProp, defaultValue, onValueChange);
  const ref = useRef<HTMLTextAreaElement>(null);
  const hintId = useId();
  const empty = value.trim() === "";

  // Grow with the content, up to maxRows lines.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    const css = getComputedStyle(el);
    const line = parseFloat(css.lineHeight) || 22;
    const padding = parseFloat(css.paddingTop) + parseFloat(css.paddingBottom);
    const border = parseFloat(css.borderTopWidth) + parseFloat(css.borderBottomWidth);
    const max = line * maxRows + padding + border;
    el.style.height = `${Math.min(el.scrollHeight + border, max)}px`;
  }, [value, maxRows]);

  useEffect(() => {
    if (!(autoFocus || editing)) return;
    const el = ref.current;
    if (!el) return;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  }, [autoFocus, editing]);

  const submit = () => {
    if (disabled || empty) return;
    onSubmit(value.trim());
    if (valueProp === undefined) setValue("");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit();
    } else if (event.key === "Escape" && editing) {
      event.preventDefault();
      onCancelEdit?.();
    }
  };

  return (
    <form
      className={cx(styles.composer, className)}
      onSubmit={(event: FormEvent) => {
        event.preventDefault();
        submit();
      }}
      {...props}
    >
      {editing && (
        <div className={styles.editBanner}>
          <PenIcon />
          <span className={styles.grow}>{l.editing}</span>
          <button type="button" className={styles.textButton} onClick={onCancelEdit}>
            {l.cancel}
          </button>
        </div>
      )}
      <div className={styles.composerRow}>
        {start}
        <textarea
          ref={ref}
          rows={1}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={l.placeholder}
          aria-label={l.input}
          aria-describedby={showHint ? hintId : undefined}
          disabled={disabled}
          className={styles.textarea}
        />
        <button
          type="submit"
          aria-label={editing ? l.save : l.send}
          title={editing ? l.save : l.send}
          disabled={disabled || empty}
          className={styles.send}
        >
          {editing ? <CheckIcon /> : <SendIcon />}
        </button>
      </div>
      {showHint && (
        <span id={hintId} className={styles.hint}>
          {l.hint}
        </span>
      )}
    </form>
  );
}

const icon = (d: string, size = "1.25rem") =>
  function Icon() {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d={d}
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  };
const SendIcon = icon("M14 2L7 9M14 2l-4.5 12-2.5-5-5-2.5z");
const CheckIcon = icon("M3.5 8.5l3 3 6-7");
const PenIcon = icon("M10.5 2.5l3 3L6 13H3v-3z", "1rem");
