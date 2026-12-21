import type { ReactNode } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { tokens, useTheme } from "../theme";
import { CloseIcon } from "./Icon";
import { IconButton } from "./IconButton";
import { Overlay } from "./Overlay";
import { Text } from "./Text";

export type DialogSize = "sm" | "md" | "lg";

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  /** Widest width: sm 384, md 512, lg 768. @default "md" */
  size?: DialogSize;
  /** Accessible label of the close button. @default "Fermer" */
  closeLabel?: string;
  children?: ReactNode;
}

const MAX_WIDTH = { sm: 384, md: 512, lg: 768 } as const;

/** Modal panel, centred, e.g. to confirm a destructive action. */
export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  size = "md",
  closeLabel = "Fermer",
  children,
}: DialogProps) {
  const { colors, fonts, shadow } = useTheme();
  const close = () => onOpenChange(false);
  return (
    <Overlay open={open} onClose={close} style={styles.position}>
      <View
        role="dialog"
        aria-label={title}
        aria-modal
        onAccessibilityEscape={close}
        style={[
          styles.panel,
          {
            maxWidth: MAX_WIDTH[size],
            backgroundColor: colors.bg,
            borderColor: colors.border,
            boxShadow: shadow.lg,
          },
        ]}
      >
        <ScrollView
          style={styles.scroll}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
        >
          <View style={styles.header}>
            <Text
              role="heading"
              style={{ fontFamily: fonts.heading, fontSize: tokens.text.lg, lineHeight: 23 }}
            >
              {title}
            </Text>
            {!!description && (
              <Text size="sm" tone="muted">
                {description}
              </Text>
            )}
          </View>
          {children}
        </ScrollView>
        <IconButton
          label={closeLabel}
          icon={CloseIcon}
          size="sm"
          onPress={close}
          style={styles.close}
        />
      </View>
    </Overlay>
  );
}

/** Right-aligned action row, at the bottom of a Dialog. */
export function DialogFooter({ children }: { children: ReactNode }) {
  return <View style={styles.footer}>{children}</View>;
}

const styles = StyleSheet.create({
  position: { alignItems: "center", justifyContent: "center", padding: tokens.space[4] },
  panel: { width: "100%", maxHeight: "100%", borderWidth: 1, borderRadius: tokens.radius.lg },
  scroll: { flexGrow: 0 },
  content: { gap: tokens.space[4], padding: tokens.space[6] },
  header: { gap: tokens.space[1], paddingRight: tokens.space[8] },
  footer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-end",
    gap: tokens.space[2],
  },
  close: { position: "absolute", top: tokens.space[4], right: tokens.space[4] },
});
