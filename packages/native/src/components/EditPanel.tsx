import { useState, type ReactNode } from "react";
import { KeyboardAvoidingView, Modal, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens, useTheme } from "../theme";
import { useReducedMotion } from "../useReducedMotion";
import { Button } from "./Button";
import { CloseIcon, Glyph } from "./Icon";
import { IconButton } from "./IconButton";
import { Heading, Text } from "./Text";

export interface EditPanelLabels {
  close: string;
  unsavedTitle: string;
  unsavedDescription: string;
  discard: string;
  keepEditing: string;
}

const defaultLabels: EditPanelLabels = {
  close: "Fermer",
  unsavedTitle: "Modifications non enregistrées",
  unsavedDescription: "Si vous fermez maintenant, vos changements seront perdus.",
  discard: "Quitter sans enregistrer",
  keepEditing: "Continuer l'édition",
};

export interface EditPanelProps {
  open: boolean;
  /** Called when the panel closes, after any unsaved-changes confirmation. */
  onOpenChange: (open: boolean) => void;
  title: string;
  eyebrow?: string;
  description?: string;
  /** The form has unsaved changes: closing first shows a confirmation banner. */
  dirty?: boolean;
  /** Called when the user confirms leaving without saving, before the panel closes. */
  onDiscard?: () => void;
  /** Saving in progress: the panel cannot be closed and its fields are inert. */
  submitting?: boolean;
  /**
   * Buttons that stay at the bottom, sharing the width. `close` goes through the
   * confirmation: give it to the Cancel button (the web's `EditPanelClose`).
   */
  footer?: (close: () => void) => ReactNode;
  children?: ReactNode;
  /** Texts of the panel, French by default. */
  labels?: Partial<EditPanelLabels>;
}

/** Full-screen panel that slides up to hold a form, as @vulcan/ui does on phones. */
export function EditPanel({
  open,
  onOpenChange,
  title,
  eyebrow,
  description,
  dirty = false,
  onDiscard,
  submitting = false,
  footer,
  children,
  labels: labelsProp,
}: EditPanelProps) {
  const labels = { ...defaultLabels, ...labelsProp };
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const reducedMotion = useReducedMotion();
  const [confirming, setConfirming] = useState(false);
  // The confirmation goes away with the panel, or once the form is clean again.
  if (confirming && (!open || !dirty)) setConfirming(false);

  const requestClose = () => {
    if (submitting) return;
    // The back button on the banner means "keep editing".
    if (dirty) setConfirming(!confirming);
    else onOpenChange(false);
  };
  const discard = () => {
    setConfirming(false);
    onDiscard?.();
    onOpenChange(false);
  };
  const bottom = { paddingBottom: Math.max(tokens.space[5], insets.bottom) };

  return (
    <Modal
      visible={open}
      statusBarTranslucent
      navigationBarTranslucent
      animationType={reducedMotion ? "none" : "slide"}
      onRequestClose={requestClose}
    >
      <KeyboardAvoidingView
        behavior="padding"
        role="dialog"
        aria-label={title}
        aria-modal
        aria-busy={submitting || undefined}
        style={[styles.fill, { paddingTop: insets.top, backgroundColor: colors.bgElevated }]}
      >
        <View style={[styles.header, { borderColor: colors.border }]}>
          <View style={styles.titles}>
            {!!eyebrow && <Heading level={6}>{eyebrow}</Heading>}
            <Heading level={4} style={styles.title}>
              {title}
            </Heading>
            {!!description && (
              <Text size="sm" tone="muted">
                {description}
              </Text>
            )}
          </View>
          <IconButton
            label={labels.close}
            icon={CloseIcon}
            disabled={submitting}
            onPress={requestClose}
          />
        </View>

        <ScrollView
          style={[styles.fill, submitting && styles.inert]}
          contentContainerStyle={styles.body}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>

        {confirming ? (
          <View
            role="alert"
            aria-live="assertive"
            style={[
              styles.confirm,
              bottom,
              { backgroundColor: colors.accentSubtle, borderColor: colors.accent },
            ]}
          >
            <View style={styles.confirmText}>
              <Glyph name="warning" size={18} color={colors.accent} />
              <View style={styles.fill}>
                <Text size="sm" weight="semibold">
                  {labels.unsavedTitle}
                </Text>
                <Text size="sm" tone="muted">
                  {labels.unsavedDescription}
                </Text>
              </View>
            </View>
            <Button fullWidth style={styles.touch} onPress={() => setConfirming(false)}>
              {labels.keepEditing}
            </Button>
            <Button fullWidth variant="ghost" tone="danger" style={styles.touch} onPress={discard}>
              {labels.discard}
            </Button>
          </View>
        ) : (
          footer && (
            <View style={[styles.footer, bottom, { borderColor: colors.border }]}>
              {footer(requestClose)}
            </View>
          )
        )}
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: tokens.space[3],
    paddingTop: tokens.space[3],
    paddingRight: tokens.space[2],
    paddingBottom: 14,
    paddingLeft: tokens.space[4],
    borderBottomWidth: 1,
  },
  titles: { flex: 1, gap: tokens.space[1] },
  title: { fontSize: 20, lineHeight: 25, paddingTop: 6 },
  body: { gap: tokens.space[4], paddingHorizontal: tokens.space[4], paddingVertical: 20 },
  inert: { opacity: 0.55, pointerEvents: "none" },
  touch: { minHeight: 44 },
  footer: {
    flexDirection: "row",
    gap: tokens.space[2],
    paddingHorizontal: tokens.space[4],
    paddingTop: tokens.space[4],
    borderTopWidth: 1,
  },
  confirm: {
    gap: tokens.space[3],
    paddingHorizontal: tokens.space[4],
    paddingTop: tokens.space[4],
    borderTopWidth: 1,
  },
  confirmText: { flexDirection: "row", gap: 10 },
});
