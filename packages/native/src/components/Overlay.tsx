import type { ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useTheme } from "../theme";
import { useReducedMotion } from "../useReducedMotion";

/**
 * Dimmed layer over the app. Pressing it, or Android's back button, calls `onClose`.
 * Shared by the dialog, the sheet of `Select` and the account menu.
 */
export function Overlay({
  open,
  onClose,
  dimmed = true,
  style,
  children,
}: {
  open: boolean;
  onClose: () => void;
  dimmed?: boolean;
  /** Where the content sits. */
  style: StyleProp<ViewStyle>;
  children: ReactNode;
}) {
  const { colors } = useTheme();
  const reducedMotion = useReducedMotion();
  return (
    <Modal
      visible={open}
      transparent
      statusBarTranslucent
      navigationBarTranslucent
      animationType={reducedMotion ? "none" : "fade"}
      onRequestClose={onClose}
    >
      {/* "padding" on both systems: the window is not resized under an edge-to-edge app. */}
      <KeyboardAvoidingView behavior="padding" style={styles.fill}>
        <Pressable
          // Screen readers close with the button or the system gesture.
          aria-hidden
          tabIndex={-1}
          testID="vulcan-overlay"
          onPress={onClose}
          style={[StyleSheet.absoluteFill, dimmed && { backgroundColor: colors.overlay }]}
        />
        <View style={[styles.fill, styles.content, style]}>{children}</View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { pointerEvents: "box-none" },
});
