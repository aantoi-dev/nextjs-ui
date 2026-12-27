import type { ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens, useTheme, withAlpha } from "../theme";
import type { IconComponent } from "./Icon";
import { Overlay } from "./Overlay";
import { Text } from "./Text";

export type SheetTone = "default" | "danger";

export interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  /** Large round icon above a centred title, e.g. for a confirmation. */
  icon?: IconComponent;
  /** Colour of the icon. @default "default" */
  tone?: SheetTone;
  children?: ReactNode;
  /** Buttons pinned under the content, e.g. "Supprimer" and "Annuler". */
  footer?: ReactNode;
}

/**
 * Panel that rises from the bottom of the screen: a choice of actions (`SheetAction`),
 * a confirmation, a short list. Pressing outside, or Android's back button, closes it.
 */
export function Sheet({
  open,
  onOpenChange,
  title,
  description,
  icon: Icon,
  tone = "default",
  children,
  footer,
}: SheetProps) {
  const { colors, fonts, shadow } = useTheme();
  const insets = useSafeAreaInsets();
  const close = () => onOpenChange(false);
  const iconColor = tone === "danger" ? colors.danger : colors.accent;
  return (
    <Overlay open={open} onClose={close} style={styles.bottom}>
      <View
        role="dialog"
        aria-modal
        aria-label={title}
        onAccessibilityEscape={close}
        style={[
          styles.sheet,
          {
            paddingBottom: Math.max(tokens.space[4], insets.bottom),
            backgroundColor: colors.bgElevated,
            borderColor: colors.border,
            boxShadow: shadow.lg,
          },
        ]}
      >
        <View aria-hidden style={[styles.grabber, { backgroundColor: colors.borderStrong }]} />
        <ScrollView
          style={styles.scroll}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
        >
          <View style={[styles.header, Icon && styles.centred]}>
            {Icon && (
              <View style={[styles.icon, { backgroundColor: withAlpha(iconColor, 0.12) }]}>
                <Icon size={24} color={iconColor} />
              </View>
            )}
            <Text
              role="heading"
              style={[
                { fontFamily: fonts.heading, fontSize: tokens.text.xl, lineHeight: 26 },
                Icon && styles.centredText,
              ]}
            >
              {title}
            </Text>
            {!!description && (
              <Text size="sm" tone="muted" style={Icon && styles.centredText}>
                {description}
              </Text>
            )}
          </View>
          {children}
        </ScrollView>
        {footer && <View style={styles.footer}>{footer}</View>}
      </View>
    </Overlay>
  );
}

export interface SheetActionProps {
  label: string;
  /** Second line, e.g. "Depuis Fichiers, iCloud Drive…". */
  description?: string;
  icon?: IconComponent;
  onPress: () => void;
  /** @default "default" */
  tone?: SheetTone;
  disabled?: boolean;
  testID?: string;
}

/** One choice in a `Sheet`: an icon in a tinted square, a label and a second line. */
export function SheetAction({
  label,
  description,
  icon: Icon,
  onPress,
  tone = "default",
  disabled,
  testID,
}: SheetActionProps) {
  const { colors } = useTheme();
  const color = tone === "danger" ? colors.danger : colors.accent;
  return (
    <Pressable
      role="button"
      aria-label={description ? `${label}, ${description}` : label}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      testID={testID}
      onPress={onPress}
      style={({ pressed }) => [
        styles.action,
        { borderColor: colors.border },
        pressed && { backgroundColor: colors.bgSubtle },
        disabled && { opacity: 0.45 },
      ]}
    >
      {Icon && (
        <View style={[styles.actionIcon, { backgroundColor: withAlpha(color, 0.1) }]}>
          <Icon size={20} color={color} />
        </View>
      )}
      <View style={styles.flex}>
        <Text weight="semibold" tone={tone === "danger" ? "danger" : "default"}>
          {label}
        </Text>
        {!!description && (
          <Text size="sm" tone="muted">
            {description}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bottom: { justifyContent: "flex-end" },
  sheet: {
    maxHeight: "90%",
    paddingTop: tokens.space[2],
    borderTopWidth: 1,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },
  grabber: { alignSelf: "center", width: 36, height: 5, borderRadius: tokens.radius.full },
  scroll: { flexGrow: 0 },
  content: { gap: tokens.space[3], padding: tokens.space[4] },
  header: { gap: tokens.space[1] },
  centred: { alignItems: "center", gap: tokens.space[2] },
  centredText: { textAlign: "center" },
  icon: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: tokens.radius.full,
  },
  footer: { gap: tokens.space[2], paddingHorizontal: tokens.space[4] },
  action: {
    flexDirection: "row",
    alignItems: "center",
    gap: tokens.space[3],
    minHeight: 60,
    paddingVertical: tokens.space[2],
    paddingHorizontal: tokens.space[1],
    borderBottomWidth: 1,
  },
  actionIcon: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: tokens.radius.lg,
  },
  flex: { flex: 1 },
});
